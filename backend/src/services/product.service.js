const prisma = require('../config/database');
const AppError = require('../utils/AppError');

const getAll = async (query = {}) => {
  const { archived, search } = query;
  const where = {};

  if (archived !== undefined) {
    where.is_archived = archived === 'true';
  }
  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }

  return prisma.product.findMany({
    where,
    include: {
      tax: true,
      variants: {
        include: { attribute: true, attribute_value: true },
      },
      recurring_prices: { include: { recurring_plan: true } },
    },
    orderBy: { id: 'desc' },
  });
};

const getById = async (id) => {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      tax: true,
      variants: {
        include: { attribute: true, attribute_value: true },
      },
      recurring_prices: { include: { recurring_plan: true } },
    },
  });
  if (!product) throw new AppError('Product not found', 404);
  return product;
};

const create = async (data) => {
  return prisma.product.create({
    data: {
      name: data.name,
      type: data.type,
      sales_price: data.sales_price,
      cost_price: data.cost_price || 0,
      tax_id: data.tax_id || null,
      description: data.description || null,
    },
    include: { tax: true },
  });
};

const update = async (id, data) => {
  await getById(id);
  return prisma.product.update({
    where: { id },
    data: {
      name: data.name,
      type: data.type,
      sales_price: data.sales_price,
      cost_price: data.cost_price,
      tax_id: data.tax_id,
      description: data.description,
    },
    include: { tax: true },
  });
};

const remove = async (id) => {
  await getById(id);
  return prisma.product.delete({ where: { id } });
};

const toggleArchive = async (id) => {
  const product = await getById(id);
  return prisma.product.update({
    where: { id },
    data: { is_archived: !product.is_archived },
  });
};

module.exports = { getAll, getById, create, update, remove, toggleArchive };
