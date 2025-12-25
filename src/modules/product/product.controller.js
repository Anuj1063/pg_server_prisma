const productService = require("./product.service");

const createProduct = async (req, res) => {
  const product = await productService.createProduct(req.body);
  res.json(product);
};

const getProducts = async (req, res) => {
  const products = await productService.getProducts();
  res.json(products);
};

module.exports = {
  createProduct,
  getProducts,
};
