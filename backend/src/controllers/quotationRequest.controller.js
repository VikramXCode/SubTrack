const quotationRequestService = require('../services/quotationRequest.service');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Get all quotation requests
 */
const getAll = asyncHandler(async (req, res) => {
  const filters = {};
  
  // Portal users can only see their own requests
  if (req.user.role === 'portal') {
    filters.userId = req.user.id;
  }
  
  // Filter by status
  if (req.query.status) {
    filters.status = req.query.status;
  }

  const requests = await quotationRequestService.getAll(filters);
  res.json(requests);
});

/**
 * Get quotation request by ID
 */
const getById = asyncHandler(async (req, res) => {
  const request = await quotationRequestService.getById(Number(req.params.id));
  
  // Portal users can only view their own requests
  if (req.user.role === 'portal' && request.user_id !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  res.json(request);
});

/**
 * Create quotation request (portal users)
 */
const create = asyncHandler(async (req, res) => {
  const data = {
    userId: req.user.id,
    contactId: req.body.contactId,
    productId: req.body.productId,
    quantity: req.body.quantity,
    requestedPrice: req.body.requestedPrice,
    notes: req.body.notes,
  };

  const request = await quotationRequestService.create(data);
  res.status(201).json(request);
});

/**
 * Update quotation request (internal/admin to send quote)
 */
const update = asyncHandler(async (req, res) => {
  const data = {
    quotedPrice: req.body.quotedPrice,
    adminNotes: req.body.adminNotes,
    status: req.body.status,
  };

  const request = await quotationRequestService.update(Number(req.params.id), data);
  res.json(request);
});

/**
 * Update request status (portal users accept/reject/negotiate)
 */
const updateStatus = asyncHandler(async (req, res) => {
  const data = {
    userId: req.user.id,
    requestedPrice: req.body.requestedPrice,
    notes: req.body.notes,
  };

  const request = await quotationRequestService.updateStatus(
    Number(req.params.id),
    req.body.status,
    data
  );
  res.json(request);
});

/**
 * Delete quotation request
 */
const remove = asyncHandler(async (req, res) => {
  await quotationRequestService.remove(Number(req.params.id));
  res.json({ message: 'Quotation request deleted' });
});

module.exports = {
  getAll,
  getById,
  create,
  update,
  updateStatus,
  remove,
};
