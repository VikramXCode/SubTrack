const invoiceService = require('../services/invoice.service');
const asyncHandler = require('../utils/asyncHandler');

const getById = asyncHandler(async (req, res) => {
  const invoice = await invoiceService.getById(parseInt(req.params.id, 10));
  res.json(invoice);
});

const confirm = asyncHandler(async (req, res) => {
  const invoice = await invoiceService.confirm(parseInt(req.params.id, 10));
  res.json(invoice);
});

const cancel = asyncHandler(async (req, res) => {
  const invoice = await invoiceService.cancel(parseInt(req.params.id, 10));
  res.json(invoice);
});

const resetDraft = asyncHandler(async (req, res) => {
  const invoice = await invoiceService.resetToDraft(parseInt(req.params.id, 10));
  res.json(invoice);
});

const pay = asyncHandler(async (req, res) => {
  const invoice = await invoiceService.pay(parseInt(req.params.id, 10), req.body);
  res.json(invoice);
});

module.exports = { getById, confirm, cancel, resetDraft, pay };
