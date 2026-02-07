const contactService = require('../services/contact.service');
const asyncHandler = require('../utils/asyncHandler');

const getAll = asyncHandler(async (req, res) => {
  const contacts = await contactService.getAll(req.user.id);
  res.json(contacts);
});

const getById = asyncHandler(async (req, res) => {
  const contact = await contactService.getById(parseInt(req.params.id, 10));
  res.json(contact);
});

const create = asyncHandler(async (req, res) => {
  const contact = await contactService.create(req.user.id, req.body);
  res.status(201).json(contact);
});

const update = asyncHandler(async (req, res) => {
  const contact = await contactService.update(parseInt(req.params.id, 10), req.body);
  res.json(contact);
});

const remove = asyncHandler(async (req, res) => {
  await contactService.remove(parseInt(req.params.id, 10));
  res.json({ message: 'Contact deleted' });
});

module.exports = { getAll, getById, create, update, remove };
