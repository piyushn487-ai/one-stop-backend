const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  searchProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// IMPORTANT: static routes pehle
router.get("/search", searchProducts);
router.get("/category/:category", getProductsByCategory);

// normal routes baad me
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;