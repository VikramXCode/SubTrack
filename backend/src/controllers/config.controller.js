const {
  taxService,
  attributeService,
  recurringPlanService,
  quotationTemplateService,
  paymentTermService,
  discountService,
} = require('../services/config.service');
const asyncHandler = require('../utils/asyncHandler');

// ─── Helpers to create standard CRUD controllers ────────
const makeCrud = (service) => ({
  getAll: asyncHandler(async (_req, res) => {
    res.json(await service.getAll());
  }),
  getById: asyncHandler(async (req, res) => {
    res.json(await service.getById(parseInt(req.params.id, 10)));
  }),
  create: asyncHandler(async (req, res) => {
    res.status(201).json(await service.create(req.body));
  }),
  update: asyncHandler(async (req, res) => {
    res.json(await service.update(parseInt(req.params.id, 10), req.body));
  }),
  remove: asyncHandler(async (req, res) => {
    await service.remove(parseInt(req.params.id, 10));
    res.json({ message: 'Deleted successfully' });
  }),
});

const taxController = makeCrud(taxService);
const attributeController = {
  ...makeCrud(attributeService),
  addValue: asyncHandler(async (req, res) => {
    const val = await attributeService.addValue(parseInt(req.params.id, 10), req.body);
    res.status(201).json(val);
  }),
  removeValue: asyncHandler(async (req, res) => {
    await attributeService.removeValue(parseInt(req.params.valueId, 10));
    res.json({ message: 'Attribute value deleted' });
  }),
};
const recurringPlanController = makeCrud(recurringPlanService);
const quotationTemplateController = makeCrud(quotationTemplateService);
const paymentTermController = makeCrud(paymentTermService);
const discountController = makeCrud(discountService);

module.exports = {
  taxController,
  attributeController,
  recurringPlanController,
  quotationTemplateController,
  paymentTermController,
  discountController,
};
