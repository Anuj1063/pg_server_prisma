const prisma = require("../../prisma");

const createProduct = (data) => {
  return prisma.product.create({ data });
};

const getProducts = () => {
  return prisma.product.findMany();
};

module.exports = {
  createProduct,
  getProducts,
};
