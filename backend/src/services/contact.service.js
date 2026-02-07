const prisma = require('../config/database');
const AppError = require('../utils/AppError');

const getAll = async (userId) => {
  return prisma.contact.findMany({
    where: { user_id: userId },
    orderBy: { id: 'desc' },
  });
};

const getById = async (id) => {
  const contact = await prisma.contact.findUnique({ where: { id } });
  if (!contact) throw new AppError('Contact not found', 404);
  return contact;
};

const create = async (userId, data) => {
  return prisma.contact.create({
    data: {
      user_id: userId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
    },
  });
};

const update = async (id, data) => {
  await getById(id);
  return prisma.contact.update({
    where: { id },
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
    },
  });
};

const remove = async (id) => {
  await getById(id);
  return prisma.contact.delete({ where: { id } });
};

module.exports = { getAll, getById, create, update, remove };
