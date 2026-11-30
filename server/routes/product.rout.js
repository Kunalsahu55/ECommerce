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

// Support function export or object exports like { admin }, { isAdmin }, { protect }
const resolveAdminMiddleware = (authModule) => {
  if (typeof authModule === "function") return authModule;
  if (authModule && typeof authModule === "object") {
    return authModule.admin || authModule.isAdmin || authModule.protect || null;
  }
  return null;
};

const admin = resolveAdminMiddleware(auth);

const ensureHandler = (fn, name) => {
  if (typeof fn !== "function") {
    throw new Error(`Missing or invalid route handler: "${name}"`);
  }
  return fn;
};

router.get("/", ensureHandler(getProducts, "getProducts"));
router.get("/:id", ensureHandler(getProductById, "getProductById"));

router.post("/", ensureHandler(admin, "admin"), ensureHandler(createProduct, "createProduct"));
router.put("/:id", ensureHandler(admin, "admin"), ensureHandler(updateProduct, "updateProduct"));
router.delete("/:id", ensureHandler(admin, "admin"), ensureHandler(deleteProduct, "deleteProduct"));

module.exports = router;