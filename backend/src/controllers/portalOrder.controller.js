const portalOrderService = require('../services/portalOrder.service');
const asyncHandler = require('../utils/asyncHandler');

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await portalOrderService.getMyOrders(req.user.id);
  res.json(orders);
});

const getMyOrderById = asyncHandler(async (req, res) => {
  const order = await portalOrderService.getMyOrderById(
    req.user.id,
    parseInt(req.params.id, 10)
  );
  res.json(order);
});

const renewMyOrder = asyncHandler(async (req, res) => {
  const order = await portalOrderService.renewMyOrder(
    req.user.id,
    parseInt(req.params.id, 10)
  );
  res.status(201).json(order);
});

const closeMyOrder = asyncHandler(async (req, res) => {
  const order = await portalOrderService.closeMyOrder(
    req.user.id,
    parseInt(req.params.id, 10)
  );
  res.json(order);
});

module.exports = { getMyOrders, getMyOrderById, renewMyOrder, closeMyOrder };
