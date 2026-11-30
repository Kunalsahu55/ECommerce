const express = require("express");
const auth = require("../middleware/auth.middleware");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

const router = express.Router();

// Agar auth.middleware direct function export kare ya { admin } export kare, dono handle ho jayenge
const admin = typeof auth === "function" ? auth : auth.admin;

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post("/", admin, createProduct);
router.put("/:id", admin, updateProduct);
router.delete("/:id", admin, deleteProduct);

module.exports = router;