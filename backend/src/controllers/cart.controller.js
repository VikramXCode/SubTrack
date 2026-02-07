const cartService = require('../services/cart.service');
const asyncHandler = require('../utils/asyncHandler');

const getCart = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart(req.user.id);
  res.json(cart);
});

const addItem = asyncHandler(async (req, res) => {
  const item = await cartService.addItem(req.user.id, req.body);
  res.status(201).json(item);
});

const updateItem = asyncHandler(async (req, res) => {
  const item = await cartService.updateItem(
    req.user.id,
    parseInt(req.params.itemId, 10),
    req.body
  );
  res.json(item);
});

const removeItem = asyncHandler(async (req, res) => {
  await cartService.removeItem(req.user.id, parseInt(req.params.itemId, 10));
  res.json({ message: 'Item removed from cart' });
});

const applyDiscount = asyncHandler(async (req, res) => {
  const cart = await cartService.applyDiscount(req.user.id, req.body.code);
  res.json(cart);
});

const removeDiscount = asyncHandler(async (req, res) => {
  const cart = await cartService.removeDiscount(req.user.id);
  res.json(cart);
});

const checkout = asyncHandler(async (req, res) => {
  const result = await cartService.checkout(req.user.id);
  res.status(201).json(result);
});

module.exports = { getCart, addItem, updateItem, removeItem, applyDiscount, removeDiscount, checkout };
