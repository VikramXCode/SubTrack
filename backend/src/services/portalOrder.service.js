const prisma = require('../config/database');
const AppError = require('../utils/AppError');

/**
 * Get portal orders for a user (subscriptions created via checkout).
 */
const getMyOrders = async (userId) => {
  // Find contacts associated with this portal user
  const contacts = await prisma.contact.findMany({
    where: { user_id: userId },
    select: { id: true },
  });
  const contactIds = contacts.map((c) => c.id);

  if (contactIds.length === 0) return [];

  return prisma.subscription.findMany({
    where: {
      customer_id: { in: contactIds },
      state: { in: ['confirmed', 'closed'] },
    },
    include: {
      recurring_plan: true,
      order_lines: { include: { product: true, variant: true } },
      invoices: true,
    },
    orderBy: { id: 'desc' },
  });
};

const getMyOrderById = async (userId, orderId) => {
  const contacts = await prisma.contact.findMany({
    where: { user_id: userId },
    select: { id: true },
  });
  const contactIds = contacts.map((c) => c.id);

  const order = await prisma.subscription.findFirst({
    where: {
      id: orderId,
      customer_id: { in: contactIds },
    },
    include: {
      customer: true,
      recurring_plan: true,
      order_lines: { include: { product: true, variant: true, tax: true } },
      invoices: { include: { lines: true } },
    },
  });

  if (!order) throw new AppError('Order not found', 404);
  return order;
};

const renewMyOrder = async (userId, orderId) => {
  const order = await getMyOrderById(userId, orderId);
  if (order.state !== 'confirmed' && order.state !== 'closed') {
    throw new AppError('Order cannot be renewed from current state', 400);
  }
  if (order.recurring_plan && !order.recurring_plan.renewable) {
    throw new AppError('This plan does not allow renewal', 400);
  }

  const { generateSubscriptionNumber } = require('../utils/generators');
  const number = await generateSubscriptionNumber();

  return prisma.subscription.create({
    data: {
      number,
      customer_id: order.customer_id,
      recurring_plan_id: order.recurring_plan_id,
      quotation_date: new Date(),
      order_date: new Date(),
      start_date: order.end_date || new Date(),
      state: 'confirmed',
      parent_subscription_id: order.id,
      subscription_type: 'renewal',
      order_lines: {
        create: order.order_lines.map((line) => ({
          product_id: line.product_id,
          variant_id: line.variant_id,
          quantity: line.quantity,
          unit_price: line.unit_price,
          discount: line.discount,
          tax_id: line.tax_id,
          amount: line.amount,
        })),
      },
    },
    include: { order_lines: true },
  });
};

const closeMyOrder = async (userId, orderId) => {
  const order = await getMyOrderById(userId, orderId);
  if (order.state !== 'confirmed') {
    throw new AppError('Only confirmed orders can be closed', 400);
  }
  if (order.recurring_plan && !order.recurring_plan.closable) {
    throw new AppError('This plan does not allow closing', 400);
  }

  return prisma.subscription.update({
    where: { id: orderId },
    data: { state: 'closed', end_date: new Date() },
  });
};

module.exports = { getMyOrders, getMyOrderById, renewMyOrder, closeMyOrder };
