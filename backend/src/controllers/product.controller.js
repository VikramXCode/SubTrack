const productService = require('../services/product.service');
const asyncHandler = require('../utils/asyncHandler');

const getAll = asyncHandler(async (req, res) => {
  const products = await productService.getAll(req.query);
  res.json(products);
});

const getById = asyncHandler(async (req, res) => {
  const product = await productService.getById(parseInt(req.params.id, 10));
  res.json(product);
});

const create = asyncHandler(async (req, res) => {
  const product = await productService.create(req.body);
  res.status(201).json(product);
});

const update = asyncHandler(async (req, res) => {
  const product = await productService.update(parseInt(req.params.id, 10), req.body);
  res.json(product);
});

const remove = asyncHandler(async (req, res) => {
  await productService.remove(parseInt(req.params.id, 10));
  res.json({ message: 'Product deleted' });
});

const toggleArchive = asyncHandler(async (req, res) => {
  const product = await productService.toggleArchive(parseInt(req.params.id, 10));
  res.json(product);
});

module.exports = { getAll, getById, create, update, remove, toggleArchive };
