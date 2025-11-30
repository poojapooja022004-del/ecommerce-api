const express = require("express");
const router = express.Router();

const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

const auth = require("../middlewares/auth.middleware");
const allowRoles = require("../middlewares/role.middleware");

// Admin only
router.post("/", auth, allowRoles(["admin"]), createCategory);
router.put("/:id", auth, allowRoles(["admin"]), updateCategory);
router.delete("/:id", auth, allowRoles(["admin"]), deleteCategory);

// Public
router.get("/", getCategories);

module.exports = router;
