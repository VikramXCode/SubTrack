const prisma = require('../config/database');
const AppError = require('../utils/AppError');

/**
 * Get all quotation requests
 * @param {object} filters - Filter options
 * @returns Promise<Array>
 */
const getAll = async (filters = {}) => {
  const { userId, status } = filters;
  
  const where = {};
  if (userId) where.user_id = userId;
  if (status) where.status = status;

  return prisma.quotationRequest.findMany({
    where,

    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
      contact: {
        select: { id: true, name: true, email: true },
      },
      product: {
        select: { id: true, name: true, sales_price: true, type: true },
      },
    },
    orderBy: { created_at: 'desc' },
  });
};

/**
 * Get quotation request by ID
 * @param {number} id
 * @returns Promise<object>
 */
const getById = async (id) => {
  const request = await prisma.quotationRequest.findUnique({
    where: { id },
    include: {
      user: {
        select: { id: true, name: true, email: true, phone: true },
      },
      contact: {
        select: { id: true, name: true, email: true, phone: true, address: true },
      },
      product: {
        select: { id: true, name: true, sales_price: true, type: true, description: true },
      },
    },
  });

  if (!request) {
    throw new AppError('Quotation request not found', 404);
  }

  return request;
};

/**
 * Create quotation request
 * @param {object} data
 * @returns Promise<object>
 */
const create = async (data) => {
  return prisma.quotationRequest.create({
    data: {
      user_id: data.userId,
      contact_id: data.contactId,
      product_id: data.productId,
      quantity: data.quantity,
      requested_price: data.requestedPrice,
      notes: data.notes,
    },
    include: {
      product: {
        select: { id: true, name: true, sales_price: true },
      },
    },
  });
};

/**
 * Update quotation request (for admin to quote)
 * @param {number} id
 * @param {object} data
 * @returns Promise<object>
 */
const update = async (id, data) => {
  const existing = await getById(id);

  return prisma.quotationRequest.update({
    where: { id },
    data: {
      quoted_price: data.quotedPrice,
      admin_notes: data.adminNotes,
      status: data.status || existing.status,
    },
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
      product: {
        select: { id: true, name: true, sales_price: true },
      },
    },
  });
};

/**
 * Update quotation request status (for portal user)
 * @param {number} id
 * @param {string} status
 * @param {object} data
 * @returns Promise<object>
 */
const updateStatus = async (id, status, data = {}) => {
  const existing = await getById(id);

  // Portal users can only update their own requests
  if (data.userId && existing.user_id !== data.userId) {
    throw new AppError('Unauthorized', 403);
  }

  const updateData = { status };
  
  // If negotiating, allow updating requested price
  if (status === 'negotiating' && data.requestedPrice) {
    updateData.requested_price = data.requestedPrice;
    updateData.notes = data.notes;
  }

  return prisma.quotationRequest.update({
    where: { id },
    data: updateData,
    include: {
      product: {
        select: { id: true, name: true, sales_price: true },
      },
    },
  });
};

/**
 * Delete quotation request
 * @param {number} id
 * @returns Promise<object>
 */
const remove = async (id) => {
  await getById(id); // Check if exists
  return prisma.quotationRequest.delete({ where: { id } });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  updateStatus,
  remove,
};
