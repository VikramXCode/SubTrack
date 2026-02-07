const prisma = require('../config/database');

/**
 * Generate a unique subscription number: SO001, SO002, ...
 */
const generateSubscriptionNumber = async () => {
  const last = await prisma.subscription.findFirst({
    orderBy: { id: 'desc' },
    select: { number: true },
  });

  if (!last) return 'SO001';
  const num = parseInt(last.number.replace('SO', ''), 10) + 1;
  return `SO${String(num).padStart(3, '0')}`;
};

/**
 * Generate a unique invoice number: INV/0001, INV/0002, ...
 */
const generateInvoiceNumber = async () => {
  const last = await prisma.invoice.findFirst({
    orderBy: { id: 'desc' },
    select: { number: true },
  });

  if (!last) return 'INV/0001';
  const num = parseInt(last.number.replace('INV/', ''), 10) + 1;
  return `INV/${String(num).padStart(4, '0')}`;
};

module.exports = { generateSubscriptionNumber, generateInvoiceNumber };
