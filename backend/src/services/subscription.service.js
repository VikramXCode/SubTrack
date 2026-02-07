const prisma = require('../config/database');
const AppError = require('../utils/AppError');
const { generateSubscriptionNumber } = require('../utils/generators');

const getAll = async (query = {}) => {
  const { state, customer_id } = query;
  const where = {};
  if (state) where.state = state;
  if (customer_id) where.customer_id = parseInt(customer_id, 10);

  return prisma.subscription.findMany({
    where,
    include: {
      customer: true,
      salesperson: { select: { id: true, name: true, email: true } },
      recurring_plan: true,
      quotation_template: true,
      payment_term: true,
      order_lines: {
        include: { product: true, variant: true, tax: true },
      },
    },
    orderBy: { id: 'desc' },
  });
};

const getById = async (id) => {
  const subscription = await prisma.subscription.findUnique({
    where: { id },
    include: {
      customer: true,
      salesperson: { select: { id: true, name: true, email: true } },
      recurring_plan: true,
      quotation_template: true,
      payment_term: true,
      order_lines: {
        include: { product: true, variant: true, tax: true },
      },
      invoices: true,
      child_subscriptions: true,
    },
  });
  if (!subscription) throw new AppError('Subscription not found', 404);
  return subscription;
};

const create = async (data, userId) => {
  const number = await generateSubscriptionNumber();

  // Calculate expiration from quotation template
  let expiration_date = data.expiration_date ? new Date(data.expiration_date) : null;
  if (!expiration_date && data.quotation_template_id) {
    const template = await prisma.quotationTemplate.findUnique({
      where: { id: data.quotation_template_id },
    });
    if (template) {
      expiration_date = new Date();
      expiration_date.setDate(expiration_date.getDate() + template.validity_days);
    }
  }

  const subscription = await prisma.subscription.create({
    data: {
      number,
      customer_id: data.customer_id,
      salesperson_id: userId,
      quotation_template_id: data.quotation_template_id || null,
      recurring_plan_id: data.recurring_plan_id || null,
      payment_term_id: data.payment_term_id || null,
      expiration_date,
      quotation_date: new Date(),
      start_date: data.start_date ? new Date(data.start_date) : null,
      end_date: data.end_date ? new Date(data.end_date) : null,
      state: 'draft',
      subscription_type: 'original',
      order_lines: {
        create: data.order_lines.map((line) => ({
          product_id: line.product_id,
          variant_id: line.variant_id || null,
          quantity: line.quantity,
          unit_price: line.unit_price,
          discount: line.discount || 0,
          tax_id: line.tax_id || null,
          amount: calculateLineAmount(line),
        })),
      },
    },
    include: {
      customer: true,
      order_lines: { include: { product: true } },
    },
  });

  return subscription;
};

const update = async (id, data) => {
  const existing = await getById(id);
  // Confirmed subscriptions lock order lines
  if (existing.state === 'confirmed') {
    throw new AppError('Cannot update a confirmed subscription', 400);
  }

  const updateData = {
    customer_id: data.customer_id,
    quotation_template_id: data.quotation_template_id,
    recurring_plan_id: data.recurring_plan_id,
    payment_term_id: data.payment_term_id,
    start_date: data.start_date ? new Date(data.start_date) : existing.start_date,
    end_date: data.end_date ? new Date(data.end_date) : existing.end_date,
  };

  // If order lines provided, replace them
  if (data.order_lines) {
    await prisma.subscriptionOrderLine.deleteMany({
      where: { subscription_id: id },
    });
    updateData.order_lines = {
      create: data.order_lines.map((line) => ({
        product_id: line.product_id,
        variant_id: line.variant_id || null,
        quantity: line.quantity,
        unit_price: line.unit_price,
        discount: line.discount || 0,
        tax_id: line.tax_id || null,
        amount: calculateLineAmount(line),
      })),
    };
  }

  return prisma.subscription.update({
    where: { id },
    data: updateData,
    include: {
      customer: true,
      order_lines: { include: { product: true } },
    },
  });
};

const send = async (id) => {
  const sub = await getById(id);
  if (sub.state !== 'draft') {
    throw new AppError('Only draft subscriptions can be sent', 400);
  }
  return prisma.subscription.update({
    where: { id },
    data: { state: 'quotation_sent' },
  });
};

const confirm = async (id) => {
  const sub = await getById(id);
  if (!['draft', 'quotation_sent'].includes(sub.state)) {
    throw new AppError('Subscription cannot be confirmed from current state', 400);
  }
  return prisma.subscription.update({
    where: { id },
    data: {
      state: 'confirmed',
      order_date: new Date(),
      next_invoice_date: sub.start_date || new Date(),
    },
  });
};

const cancel = async (id) => {
  const sub = await getById(id);
  if (sub.state === 'cancelled' || sub.state === 'closed') {
    throw new AppError('Subscription is already cancelled or closed', 400);
  }
  return prisma.subscription.update({
    where: { id },
    data: { state: 'cancelled' },
  });
};

const close = async (id) => {
  const sub = await getById(id);
  if (sub.state !== 'confirmed') {
    throw new AppError('Only confirmed subscriptions can be closed', 400);
  }
  if (sub.recurring_plan && !sub.recurring_plan.closable) {
    throw new AppError('This subscription plan does not allow closing', 400);
  }
  return prisma.subscription.update({
    where: { id },
    data: { state: 'closed', end_date: new Date() },
  });
};

const createInvoice = async (id) => {
  const sub = await getById(id);
  if (sub.state !== 'confirmed') {
    throw new AppError('Only confirmed subscriptions can generate invoices', 400);
  }

  const { generateInvoiceNumber } = require('../utils/generators');
  const invoiceNumber = await generateInvoiceNumber();

  // Calculate totals from order lines
  let untaxed_amount = 0;
  let tax_amount = 0;
  const invoiceLines = [];

  for (const line of sub.order_lines) {
    const lineAmount = line.amount;
    untaxed_amount += lineAmount;

    let lineTax = 0;
    if (line.tax) {
      lineTax =
        line.tax.computation === 'percentage'
          ? lineAmount * (line.tax.amount / 100)
          : line.tax.amount;
      tax_amount += lineTax;
    }

    invoiceLines.push({
      product_id: line.product_id,
      quantity: line.quantity,
      unit_price: line.unit_price,
      tax_id: line.tax_id,
      amount: lineAmount,
      discount_amount: line.discount || 0,
    });
  }

  const total = untaxed_amount + tax_amount;

  // Calculate due date from payment term
  let due_date = new Date();
  if (sub.payment_term) {
    due_date.setDate(due_date.getDate() + sub.payment_term.due_days);
  } else {
    due_date.setDate(due_date.getDate() + 30);
  }

  const invoice = await prisma.invoice.create({
    data: {
      number: invoiceNumber,
      subscription_id: id,
      customer_id: sub.customer_id,
      payment_term_id: sub.payment_term_id,
      due_date,
      untaxed_amount,
      tax_amount,
      total,
      amount_due: total,
      lines: { create: invoiceLines },
    },
    include: { lines: { include: { product: true } } },
  });

  // Advance next_invoice_date based on recurring plan
  if (sub.recurring_plan) {
    const nextDate = new Date(sub.next_invoice_date || new Date());
    const plan = sub.recurring_plan;
    switch (plan.billing_period_unit) {
      case 'weeks':
        nextDate.setDate(nextDate.getDate() + plan.billing_period_value * 7);
        break;
      case 'month':
        nextDate.setMonth(nextDate.getMonth() + plan.billing_period_value);
        break;
      case 'year':
        nextDate.setFullYear(nextDate.getFullYear() + plan.billing_period_value);
        break;
    }
    await prisma.subscription.update({
      where: { id },
      data: { next_invoice_date: nextDate },
    });
  }

  return invoice;
};

const renew = async (id) => {
  const sub = await getById(id);
  if (sub.state !== 'confirmed' && sub.state !== 'closed') {
    throw new AppError('Only confirmed or closed subscriptions can be renewed', 400);
  }
  if (sub.recurring_plan && !sub.recurring_plan.renewable) {
    throw new AppError('This subscription plan does not allow renewal', 400);
  }

  const number = await generateSubscriptionNumber();

  const renewed = await prisma.subscription.create({
    data: {
      number,
      customer_id: sub.customer_id,
      salesperson_id: sub.salesperson_id,
      quotation_template_id: sub.quotation_template_id,
      recurring_plan_id: sub.recurring_plan_id,
      payment_term_id: sub.payment_term_id,
      quotation_date: new Date(),
      start_date: sub.end_date || new Date(),
      state: 'draft',
      parent_subscription_id: sub.id,
      subscription_type: 'renewal',
      order_lines: {
        create: sub.order_lines.map((line) => ({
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

  return renewed;
};

const upsell = async (id) => {
  const sub = await getById(id);
  if (sub.state !== 'confirmed') {
    throw new AppError('Only confirmed subscriptions can be upsold', 400);
  }

  const number = await generateSubscriptionNumber();

  const upsold = await prisma.subscription.create({
    data: {
      number,
      customer_id: sub.customer_id,
      salesperson_id: sub.salesperson_id,
      quotation_template_id: sub.quotation_template_id,
      recurring_plan_id: sub.recurring_plan_id,
      payment_term_id: sub.payment_term_id,
      quotation_date: new Date(),
      start_date: new Date(),
      state: 'draft',
      parent_subscription_id: sub.id,
      subscription_type: 'upsell',
    },
    include: { order_lines: true },
  });

  return upsold;
};

const getHistory = async (id) => {
  await getById(id);
  return prisma.subscription.findMany({
    where: {
      OR: [{ id }, { parent_subscription_id: id }],
    },
    include: {
      customer: true,
      order_lines: { include: { product: true } },
    },
    orderBy: { id: 'asc' },
  });
};

// Helper: calculate line amount considering quantity, price, and discount
function calculateLineAmount(line) {
  const subtotal = line.quantity * line.unit_price;
  const discountAmount = line.discount || 0;
  return Math.max(subtotal - discountAmount, 0);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  send,
  confirm,
  cancel,
  close,
  createInvoice,
  renew,
  upsell,
  getHistory,
};
