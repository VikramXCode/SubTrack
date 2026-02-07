const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Users ────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@123', 12);
  const internalPassword = await bcrypt.hash('Internal@123', 12);
  const portalPassword = await bcrypt.hash('Portal@123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@subtrack.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@subtrack.com',
      password: adminPassword,
      role: 'admin',
      phone: '+1-555-0100',
      address: '123 Admin St, Tech City',
    },
  });

  const internal = await prisma.user.upsert({
    where: { email: 'sales@subtrack.com' },
    update: {},
    create: {
      name: 'Sales Rep',
      email: 'sales@subtrack.com',
      password: internalPassword,
      role: 'internal',
      phone: '+1-555-0200',
      address: '456 Sales Ave, Commerce Town',
    },
  });

  const portalUser = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      name: 'John Customer',
      email: 'john@example.com',
      password: portalPassword,
      role: 'portal',
      phone: '+1-555-0300',
      address: '789 Customer Blvd, Shopville',
    },
  });

  console.log('  ✓ Users created');

  // ─── Contacts ─────────────────────────────────────────
  const contact1 = await prisma.contact.create({
    data: {
      user_id: admin.id,
      name: 'Acme Corporation',
      email: 'billing@acme.com',
      phone: '+1-555-1000',
      address: '100 Business Park, Industry City',
    },
  });

  const contact2 = await prisma.contact.create({
    data: {
      user_id: admin.id,
      name: 'TechStart Inc',
      email: 'admin@techstart.io',
      phone: '+1-555-2000',
      address: '200 Startup Lane, Innovation Hub',
    },
  });

  const portalContact = await prisma.contact.create({
    data: {
      user_id: portalUser.id,
      name: 'John Customer',
      email: 'john@example.com',
      phone: '+1-555-0300',
      address: '789 Customer Blvd, Shopville',
    },
  });

  console.log('  ✓ Contacts created');

  // ─── Taxes ────────────────────────────────────────────
  const vat = await prisma.tax.create({
    data: { name: 'VAT 20%', amount: 20, computation: 'percentage' },
  });

  const gst = await prisma.tax.create({
    data: { name: 'GST 10%', amount: 10, computation: 'percentage' },
  });

  const flatTax = await prisma.tax.create({
    data: { name: 'Flat Fee $5', amount: 5, computation: 'fixed' },
  });

  console.log('  ✓ Taxes created');

  // ─── Attributes ───────────────────────────────────────
  const sizeAttr = await prisma.attribute.create({
    data: { name: 'Plan Size' },
  });

  const sizeSmall = await prisma.attributeValue.create({
    data: { attribute_id: sizeAttr.id, value: 'Small (5 users)', extra_price: 0 },
  });
  const sizeMedium = await prisma.attributeValue.create({
    data: { attribute_id: sizeAttr.id, value: 'Medium (25 users)', extra_price: 20 },
  });
  const sizeLarge = await prisma.attributeValue.create({
    data: { attribute_id: sizeAttr.id, value: 'Large (100 users)', extra_price: 50 },
  });

  const storageAttr = await prisma.attribute.create({
    data: { name: 'Storage' },
  });

  const storage10 = await prisma.attributeValue.create({
    data: { attribute_id: storageAttr.id, value: '10 GB', extra_price: 0 },
  });
  const storage50 = await prisma.attributeValue.create({
    data: { attribute_id: storageAttr.id, value: '50 GB', extra_price: 10 },
  });
  const storage200 = await prisma.attributeValue.create({
    data: { attribute_id: storageAttr.id, value: '200 GB', extra_price: 30 },
  });

  console.log('  ✓ Attributes created');

  // ─── Products ─────────────────────────────────────────
  const product1 = await prisma.product.create({
    data: {
      name: 'Cloud Hosting Basic',
      type: 'service',
      sales_price: 29.99,
      cost_price: 10,
      tax_id: gst.id,
      description: 'Basic cloud hosting with 1 vCPU, 2GB RAM',
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'Cloud Hosting Pro',
      type: 'service',
      sales_price: 79.99,
      cost_price: 30,
      tax_id: gst.id,
      description: 'Professional cloud hosting with 4 vCPU, 8GB RAM',
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: 'Email Suite',
      type: 'service',
      sales_price: 9.99,
      cost_price: 3,
      tax_id: vat.id,
      description: 'Business email with custom domain',
    },
  });

  const product4 = await prisma.product.create({
    data: {
      name: 'SSL Certificate',
      type: 'goods',
      sales_price: 49.99,
      cost_price: 15,
      tax_id: flatTax.id,
      description: 'Wildcard SSL certificate – 1 year',
    },
  });

  const product5 = await prisma.product.create({
    data: {
      name: 'Domain Registration',
      type: 'goods',
      sales_price: 12.99,
      cost_price: 8,
      description: '.com domain registration – 1 year',
    },
  });

  // Product Variants
  await prisma.productVariant.createMany({
    data: [
      { product_id: product1.id, attribute_id: sizeAttr.id, attribute_value_id: sizeSmall.id, extra_price: 0 },
      { product_id: product1.id, attribute_id: sizeAttr.id, attribute_value_id: sizeMedium.id, extra_price: 20 },
      { product_id: product1.id, attribute_id: sizeAttr.id, attribute_value_id: sizeLarge.id, extra_price: 50 },
      { product_id: product2.id, attribute_id: storageAttr.id, attribute_value_id: storage10.id, extra_price: 0 },
      { product_id: product2.id, attribute_id: storageAttr.id, attribute_value_id: storage50.id, extra_price: 10 },
      { product_id: product2.id, attribute_id: storageAttr.id, attribute_value_id: storage200.id, extra_price: 30 },
    ],
  });

  console.log('  ✓ Products & variants created');

  // ─── Recurring Plans ──────────────────────────────────
  const monthlyPlan = await prisma.recurringPlan.create({
    data: {
      name: 'Monthly',
      billing_period_value: 1,
      billing_period_unit: 'month',
      closable: true,
      pausable: true,
      renewable: true,
    },
  });

  const quarterlyPlan = await prisma.recurringPlan.create({
    data: {
      name: 'Quarterly',
      billing_period_value: 3,
      billing_period_unit: 'month',
      auto_close_value: 30,
      auto_close_unit: 'days',
      closable: true,
      pausable: false,
      renewable: true,
    },
  });

  const yearlyPlan = await prisma.recurringPlan.create({
    data: {
      name: 'Yearly',
      billing_period_value: 1,
      billing_period_unit: 'year',
      closable: true,
      pausable: false,
      renewable: true,
    },
  });

  console.log('  ✓ Recurring plans created');

  // ─── Recurring Prices ─────────────────────────────────
  await prisma.recurringPrice.createMany({
    data: [
      { product_id: product1.id, recurring_plan_id: monthlyPlan.id, price: 29.99, min_qty: 1 },
      { product_id: product1.id, recurring_plan_id: yearlyPlan.id, price: 299.99, min_qty: 1 },
      { product_id: product2.id, recurring_plan_id: monthlyPlan.id, price: 79.99, min_qty: 1 },
      { product_id: product2.id, recurring_plan_id: yearlyPlan.id, price: 799.99, min_qty: 1 },
      { product_id: product3.id, recurring_plan_id: monthlyPlan.id, price: 9.99, min_qty: 1 },
      { product_id: product3.id, recurring_plan_id: yearlyPlan.id, price: 99.99, min_qty: 1 },
    ],
  });

  console.log('  ✓ Recurring prices created');

  // ─── Quotation Templates ──────────────────────────────
  await prisma.quotationTemplate.createMany({
    data: [
      { name: 'Standard Quote', validity_days: 30, recurring_plan_id: monthlyPlan.id, last_forever: false, end_after_value: 12, end_after_unit: 'month' },
      { name: 'Annual Contract', validity_days: 15, recurring_plan_id: yearlyPlan.id, last_forever: true },
      { name: 'Trial Offer', validity_days: 7, recurring_plan_id: monthlyPlan.id, last_forever: false, end_after_value: 1, end_after_unit: 'month' },
    ],
  });

  console.log('  ✓ Quotation templates created');

  // ─── Payment Terms ────────────────────────────────────
  const net30 = await prisma.paymentTerm.create({
    data: { name: 'Net 30', due_days: 30 },
  });

  await prisma.paymentTerm.create({
    data: { name: 'Net 15', due_days: 15, early_discount_amount: 2, early_discount_type: 'percentage' },
  });

  await prisma.paymentTerm.create({
    data: { name: 'Due on Receipt', due_days: 0 },
  });

  console.log('  ✓ Payment terms created');

  // ─── Discounts ────────────────────────────────────────
  await prisma.discount.createMany({
    data: [
      {
        name: 'Welcome 10%',
        code: 'WELCOME10',
        type: 'percentage',
        amount: 10,
        limit_usage: true,
        max_usage: 100,
        start_date: new Date('2025-01-01'),
        end_date: new Date('2026-12-31'),
      },
      {
        name: '$5 Off',
        code: 'SAVE5',
        type: 'fixed',
        amount: 5,
        limit_usage: false,
      },
      {
        name: 'Hosting Special',
        code: 'HOST20',
        type: 'percentage',
        amount: 20,
        product_id: product1.id,
        limit_usage: true,
        max_usage: 50,
        start_date: new Date('2025-06-01'),
        end_date: new Date('2026-06-30'),
      },
    ],
  });

  console.log('  ✓ Discounts created');

  // ─── Sample Subscription ──────────────────────────────
  const sub = await prisma.subscription.create({
    data: {
      number: 'SO001',
      customer_id: contact1.id,
      salesperson_id: internal.id,
      recurring_plan_id: monthlyPlan.id,
      payment_term_id: net30.id,
      quotation_date: new Date(),
      order_date: new Date(),
      start_date: new Date(),
      next_invoice_date: new Date(),
      state: 'confirmed',
      subscription_type: 'original',
      order_lines: {
        create: [
          {
            product_id: product1.id,
            quantity: 1,
            unit_price: 29.99,
            amount: 29.99,
          },
          {
            product_id: product3.id,
            quantity: 5,
            unit_price: 9.99,
            amount: 49.95,
          },
        ],
      },
    },
  });

  console.log('  ✓ Sample subscription created');

  // ─── Sample Invoice ───────────────────────────────────
  await prisma.invoice.create({
    data: {
      number: 'INV/0001',
      subscription_id: sub.id,
      customer_id: contact1.id,
      payment_term_id: net30.id,
      due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      untaxed_amount: 79.94,
      tax_amount: 13.0,
      total: 92.94,
      amount_due: 92.94,
      state: 'confirmed',
      lines: {
        create: [
          { product_id: product1.id, quantity: 1, unit_price: 29.99, tax_id: gst.id, amount: 29.99 },
          { product_id: product3.id, quantity: 5, unit_price: 9.99, tax_id: vat.id, amount: 49.95 },
        ],
      },
    },
  });

  console.log('  ✓ Sample invoice created');
  console.log('\n✅ Seeding complete!');
  console.log('\n📋 Test Credentials:');
  console.log('   Admin:    admin@subtrack.com    / Admin@123');
  console.log('   Internal: sales@subtrack.com    / Internal@123');
  console.log('   Portal:   john@example.com      / Portal@123');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
