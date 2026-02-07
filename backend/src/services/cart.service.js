const prisma = require('../config/database');
const AppError = require('../utils/AppError');
const { generateSubscriptionNumber, generateInvoiceNumber } = require('../utils/generators');

/**
 * Get or create cart for user.
 */
const getCart = async (userId) => {
  let cart = await prisma.cart.findUnique({
    where: { user_id: userId },
    include: {
      discount: true,
      items: {
        include: {
          product: { include: { tax: true } },
          variant: { include: { attribute: true, attribute_value: true } },
          recurring_plan: true,
        },
      },
    },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { user_id: userId },
      include: { discount: true, items: true },
    });
  }

  return cart;
};

const addItem = async (userId, data) => {
  let cart = await prisma.cart.findUnique({ where: { user_id: userId } });
  if (!cart) {
    cart = await prisma.cart.create({ data: { user_id: userId } });
  }

  // Check if same product+variant+plan already in cart
  const existingItem = await prisma.cartItem.findFirst({
    where: {
      cart_id: cart.id,
      product_id: data.product_id,
      variant_id: data.variant_id || null,
      recurring_plan_id: data.recurring_plan_id || null,
    },
  });

  if (existingItem) {
    return prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + (data.quantity || 1) },
      include: { product: true, variant: true, recurring_plan: true },
    });
  }

  return prisma.cartItem.create({
    data: {
      cart_id: cart.id,
      product_id: data.product_id,
      variant_id: data.variant_id || null,
      recurring_plan_id: data.recurring_plan_id || null,
      quantity: data.quantity || 1,
    },
    include: { product: true, variant: true, recurring_plan: true },
  });
};

const updateItem = async (userId, itemId, data) => {
  const cart = await prisma.cart.findUnique({ where: { user_id: userId } });
  if (!cart) throw new AppError('Cart not found', 404);

  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cart_id: cart.id },
  });
  if (!item) throw new AppError('Cart item not found', 404);

  return prisma.cartItem.update({
    where: { id: itemId },
    data: { quantity: data.quantity },
    include: { product: true, variant: true, recurring_plan: true },
  });
};

const removeItem = async (userId, itemId) => {
  const cart = await prisma.cart.findUnique({ where: { user_id: userId } });
  if (!cart) throw new AppError('Cart not found', 404);

  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cart_id: cart.id },
  });
  if (!item) throw new AppError('Cart item not found', 404);

  return prisma.cartItem.delete({ where: { id: itemId } });
};

const applyDiscount = async (userId, code) => {
  const cart = await prisma.cart.findUnique({
    where: { user_id: userId },
    include: { items: { include: { product: true } } },
  });
  if (!cart) throw new AppError('Cart not found', 404);

  const discount = await prisma.discount.findUnique({ where: { code } });
  if (!discount) throw new AppError('Invalid discount code', 404);

  // Check date validity
  const now = new Date();
  if (discount.start_date && new Date(discount.start_date) > now) {
    throw new AppError('Discount is not yet active', 400);
  }
  if (discount.end_date && new Date(discount.end_date) < now) {
    throw new AppError('Discount has expired', 400);
  }

  // Check usage limit
  if (discount.limit_usage && discount.current_usage >= discount.max_usage) {
    throw new AppError('Discount usage limit reached', 400);
  }

  // Check product restriction
  if (discount.product_id) {
    const hasProduct = cart.items.some((item) => item.product_id === discount.product_id);
    if (!hasProduct) {
      throw new AppError('Discount not applicable to items in cart', 400);
    }
  }

  return prisma.cart.update({
    where: { id: cart.id },
    data: { discount_id: discount.id },
    include: { discount: true },
  });
};

const removeDiscount = async (userId) => {
  const cart = await prisma.cart.findUnique({ where: { user_id: userId } });
  if (!cart) throw new AppError('Cart not found', 404);

  return prisma.cart.update({
    where: { id: cart.id },
    data: { discount_id: null },
  });
};

const checkout = async (userId) => {
  const cart = await getCart(userId);
  if (!cart.items || cart.items.length === 0) {
    throw new AppError('Cart is empty', 400);
  }

  // Get or create contact for portal user
  let contact = await prisma.contact.findFirst({ where: { user_id: userId } });
  if (!contact) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    contact = await prisma.contact.create({
      data: {
        user_id: userId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
      },
    });
  }

  const subNumber = await generateSubscriptionNumber();
  const invNumber = await generateInvoiceNumber();

  // Build order lines from cart items
  const orderLines = cart.items.map((item) => {
    const basePrice = item.product.sales_price;
    const variantExtra = item.variant ? item.variant.extra_price : 0;
    const unitPrice = basePrice + variantExtra;
    return {
      product_id: item.product_id,
      variant_id: item.variant_id,
      quantity: item.quantity,
      unit_price: unitPrice,
      discount: 0,
      tax_id: item.product.tax_id,
      amount: item.quantity * unitPrice,
    };
  });

  let untaxed_amount = orderLines.reduce((sum, l) => sum + l.amount, 0);

  // Apply discount
  let discountTotal = 0;
  if (cart.discount) {
    if (cart.discount.type === 'percentage') {
      discountTotal = untaxed_amount * (cart.discount.amount / 100);
    } else {
      discountTotal = cart.discount.amount;
    }
    untaxed_amount = Math.max(untaxed_amount - discountTotal, 0);

    // Increment discount usage
    await prisma.discount.update({
      where: { id: cart.discount.id },
      data: { current_usage: { increment: 1 } },
    });
  }

  // Calculate tax
  let tax_amount = 0;
  for (const item of cart.items) {
    if (item.product.tax) {
      const lineAmount = item.quantity * (item.product.sales_price + (item.variant?.extra_price || 0));
      if (item.product.tax.computation === 'percentage') {
        tax_amount += lineAmount * (item.product.tax.amount / 100);
      } else {
        tax_amount += item.product.tax.amount;
      }
    }
  }

  const total = untaxed_amount + tax_amount;

  // Determine recurring plan from first cart item (if any)
  const recurring_plan_id = cart.items[0]?.recurring_plan_id || null;

  // Create subscription + invoice in a transaction
  const result = await prisma.$transaction(async (tx) => {
    const subscription = await tx.subscription.create({
      data: {
        number: subNumber,
        customer_id: contact.id,
        recurring_plan_id,
        quotation_date: new Date(),
        order_date: new Date(),
        start_date: new Date(),
        state: 'confirmed',
        subscription_type: 'original',
        order_lines: { create: orderLines },
      },
    });

    const invoice = await tx.invoice.create({
      data: {
        number: invNumber,
        subscription_id: subscription.id,
        customer_id: contact.id,
        due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        untaxed_amount,
        tax_amount,
        total,
        amount_due: total,
        lines: {
          create: orderLines.map((l) => ({
            product_id: l.product_id,
            quantity: l.quantity,
            unit_price: l.unit_price,
            tax_id: l.tax_id,
            amount: l.amount,
            discount_amount: 0,
          })),
        },
      },
    });

    // Clear cart
    await tx.cartItem.deleteMany({ where: { cart_id: cart.id } });
    await tx.cart.update({ where: { id: cart.id }, data: { discount_id: null } });

    return { subscription, invoice };
  });

  return result;
};

module.exports = {
  getCart,
  addItem,
  updateItem,
  removeItem,
  applyDiscount,
  removeDiscount,
  checkout,
};
