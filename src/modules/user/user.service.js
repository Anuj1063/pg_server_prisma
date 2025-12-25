const prisma = require("../../prisma");

const createUser = (data) => {
  return prisma.user.create({ data });
};

const getUsers = () => {
  return prisma.user.findMany();
};

const getUserById = (id) => {
  return prisma.user.findUnique({
    where: { id },
    include: { products: true },
  });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
};
