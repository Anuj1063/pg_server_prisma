const express = require("express");

const userRoutes = require("./modules/user/user.route");
const productRoutes = require("./modules/product/product.route");

const router = express.Router();

router.use("/users", userRoutes);
router.use("/products", productRoutes);

module.exports = router;
