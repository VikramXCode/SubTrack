const subscriptionService = require('../services/subscription.service');
const asyncHandler = require('../utils/asyncHandler');

const getAll = asyncHandler(async (req, res) => {
  const subs = await subscriptionService.getAll(req.query);
  res.json(subs);
});

const getById = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.getById(parseInt(req.params.id, 10));
  res.json(sub);
});

const create = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.create(req.body, req.user.id);
  res.status(201).json(sub);
});

const update = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.update(parseInt(req.params.id, 10), req.body);
  res.json(sub);
});

const send = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.send(parseInt(req.params.id, 10));
  res.json(sub);
});

const confirm = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.confirm(parseInt(req.params.id, 10));
  res.json(sub);
});

const createInvoice = asyncHandler(async (req, res) => {
  const invoice = await subscriptionService.createInvoice(parseInt(req.params.id, 10));
  res.status(201).json(invoice);
});

const renew = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.renew(parseInt(req.params.id, 10));
  res.status(201).json(sub);
});

const upsell = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.upsell(parseInt(req.params.id, 10));
  res.status(201).json(sub);
});

const cancel = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.cancel(parseInt(req.params.id, 10));
  res.json(sub);
});

const close = asyncHandler(async (req, res) => {
  const sub = await subscriptionService.close(parseInt(req.params.id, 10));
  res.json(sub);
});

const getHistory = asyncHandler(async (req, res) => {
  const history = await subscriptionService.getHistory(parseInt(req.params.id, 10));
  res.json(history);
});

module.exports = {
  getAll,
  getById,
  create,
  update,
  send,
  confirm,
  createInvoice,
  renew,
  upsell,
  cancel,
  close,
  getHistory,
};
