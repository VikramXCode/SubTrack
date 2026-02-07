const prisma = require('../config/database');
const AppError = require('../utils/AppError');

// ─── Tax ────────────────────────────────────────────────

const taxService = {
  getAll: () => prisma.tax.findMany({ orderBy: { id: 'desc' } }),
  getById: async (id) => {
    const tax = await prisma.tax.findUnique({ where: { id } });
    if (!tax) throw new AppError('Tax not found', 404);
    return tax;
  },
  create: (data) => prisma.tax.create({ data }),
  update: async (id, data) => {
    await taxService.getById(id);
    return prisma.tax.update({ where: { id }, data });
  },
  remove: async (id) => {
    await taxService.getById(id);
    return prisma.tax.delete({ where: { id } });
  },
};

// ─── Attribute ──────────────────────────────────────────

const attributeService = {
  getAll: () =>
    prisma.attribute.findMany({
      include: { values: true },
      orderBy: { id: 'desc' },
    }),
  getById: async (id) => {
    const attr = await prisma.attribute.findUnique({
      where: { id },
      include: { values: true },
    });
    if (!attr) throw new AppError('Attribute not found', 404);
    return attr;
  },
  create: (data) => prisma.attribute.create({ data: { name: data.name } }),
  update: async (id, data) => {
    await attributeService.getById(id);
    return prisma.attribute.update({ where: { id }, data: { name: data.name } });
  },
  remove: async (id) => {
    await attributeService.getById(id);
    return prisma.attribute.delete({ where: { id } });
  },
  addValue: (attributeId, data) =>
    prisma.attributeValue.create({
      data: {
        attribute_id: attributeId,
        value: data.value,
        extra_price: data.extra_price || 0,
      },
    }),
  removeValue: async (valueId) => {
    const val = await prisma.attributeValue.findUnique({ where: { id: valueId } });
    if (!val) throw new AppError('Attribute value not found', 404);
    return prisma.attributeValue.delete({ where: { id: valueId } });
  },
};

// ─── Recurring Plan ─────────────────────────────────────

const recurringPlanService = {
  getAll: () => prisma.recurringPlan.findMany({ orderBy: { id: 'desc' } }),
  getById: async (id) => {
    const plan = await prisma.recurringPlan.findUnique({ where: { id } });
    if (!plan) throw new AppError('Recurring plan not found', 404);
    return plan;
  },
  create: (data) =>
    prisma.recurringPlan.create({
      data: {
        name: data.name,
        billing_period_value: data.billing_period_value,
        billing_period_unit: data.billing_period_unit,
        auto_close_value: data.auto_close_value || null,
        auto_close_unit: data.auto_close_unit || null,
        closable: data.closable ?? true,
        pausable: data.pausable ?? false,
        renewable: data.renewable ?? true,
      },
    }),
  update: async (id, data) => {
    await recurringPlanService.getById(id);
    return prisma.recurringPlan.update({ where: { id }, data });
  },
  remove: async (id) => {
    await recurringPlanService.getById(id);
    return prisma.recurringPlan.delete({ where: { id } });
  },
};

// ─── Quotation Template ─────────────────────────────────

const quotationTemplateService = {
  getAll: () =>
    prisma.quotationTemplate.findMany({
      include: { recurring_plan: true },
      orderBy: { id: 'desc' },
    }),
  getById: async (id) => {
    const tmpl = await prisma.quotationTemplate.findUnique({
      where: { id },
      include: { recurring_plan: true },
    });
    if (!tmpl) throw new AppError('Quotation template not found', 404);
    return tmpl;
  },
  create: (data) => prisma.quotationTemplate.create({ data }),
  update: async (id, data) => {
    await quotationTemplateService.getById(id);
    return prisma.quotationTemplate.update({ where: { id }, data });
  },
  remove: async (id) => {
    await quotationTemplateService.getById(id);
    return prisma.quotationTemplate.delete({ where: { id } });
  },
};

// ─── Payment Term ───────────────────────────────────────

const paymentTermService = {
  getAll: () => prisma.paymentTerm.findMany({ orderBy: { id: 'desc' } }),
  getById: async (id) => {
    const term = await prisma.paymentTerm.findUnique({ where: { id } });
    if (!term) throw new AppError('Payment term not found', 404);
    return term;
  },
  create: (data) => prisma.paymentTerm.create({ data }),
  update: async (id, data) => {
    await paymentTermService.getById(id);
    return prisma.paymentTerm.update({ where: { id }, data });
  },
  remove: async (id) => {
    await paymentTermService.getById(id);
    return prisma.paymentTerm.delete({ where: { id } });
  },
};

// ─── Discount ───────────────────────────────────────────

const discountService = {
  getAll: () =>
    prisma.discount.findMany({
      include: { product: true },
      orderBy: { id: 'desc' },
    }),
  getById: async (id) => {
    const disc = await prisma.discount.findUnique({
      where: { id },
      include: { product: true },
    });
    if (!disc) throw new AppError('Discount not found', 404);
    return disc;
  },
  create: (data) =>
    prisma.discount.create({
      data: {
        name: data.name,
        code: data.code,
        start_date: data.start_date ? new Date(data.start_date) : null,
        end_date: data.end_date ? new Date(data.end_date) : null,
        limit_usage: data.limit_usage || false,
        max_usage: data.max_usage || null,
        type: data.type,
        amount: data.amount,
        min_purchase: data.min_purchase || null,
        min_quantity: data.min_quantity || null,
        product_id: data.product_id || null,
      },
    }),
  update: async (id, data) => {
    await discountService.getById(id);
    return prisma.discount.update({ where: { id }, data });
  },
  remove: async (id) => {
    await discountService.getById(id);
    return prisma.discount.delete({ where: { id } });
  },
};

module.exports = {
  taxService,
  attributeService,
  recurringPlanService,
  quotationTemplateService,
  paymentTermService,
  discountService,
};
