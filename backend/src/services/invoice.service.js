const prisma = require('../config/database');
const AppError = require('../utils/AppError');

const getById = async (id) => {
  const invoice = await prisma.invoice.findUnique({
    where: { id },
    include: {
      customer: true,
      subscription: true,
      payment_term: true,
      lines: { include: { product: true, tax: true } },
    },
  });
  if (!invoice) throw new AppError('Invoice not found', 404);
  return invoice;
};

const confirm = async (id) => {
  const invoice = await getById(id);
  if (invoice.state !== 'draft') {
    throw new AppError('Only draft invoices can be confirmed', 400);
  }
  return prisma.invoice.update({
    where: { id },
    data: { state: 'confirmed' },
  });
};

const cancel = async (id) => {
  const invoice = await getById(id);
  if (invoice.state === 'paid') {
    throw new AppError('Paid invoices cannot be cancelled', 400);
  }
  return prisma.invoice.update({
    where: { id },
    data: { state: 'cancelled' },
  });
};

const resetToDraft = async (id) => {
  const invoice = await getById(id);
  if (invoice.state !== 'cancelled') {
    throw new AppError('Only cancelled invoices can be reset to draft', 400);
  }
  return prisma.invoice.update({
    where: { id },
    data: { state: 'draft' },
  });
};

const pay = async (id, paymentData = {}) => {
  const invoice = await getById(id);
  if (invoice.state !== 'confirmed') {
    throw new AppError('Only confirmed invoices can be paid', 400);
  }
  if (invoice.state === 'paid') {
    throw new AppError('Invoice is already paid', 400);
  }

  return prisma.invoice.update({
    where: { id },
    data: {
      state: 'paid',
      amount_paid: invoice.total,
      amount_due: 0,
      payment_method: paymentData.payment_method || null,
      payment_date: new Date(),
    },
  });
};

module.exports = { getById, confirm, cancel, resetToDraft, pay };
