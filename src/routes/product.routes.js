const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

const auth = require("../middlewares/auth.middleware");
const allowRoles = require("../middlewares/role.middleware");

// 🟢 PUBLIC
router.get("/", getProducts);
router.get("/:id", getProductById);

// 🟠 SELLER & ADMIN
router.post("/", auth, allowRoles(["seller", "admin"]), createProduct);
router.put("/:id", auth, allowRoles(["seller", "admin"]), updateProduct);
router.delete("/:id", auth, allowRoles(["seller", "admin"]), deleteProduct);

module.exports = router;
