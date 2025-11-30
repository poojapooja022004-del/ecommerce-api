const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

const {
  addToCart,
  updateCartItem,
  removeCartItem,
  getMyCart,
  clearCart
} = require("../controllers/cart.controller");

// Must be logged in
router.post("/add", auth, addToCart);
router.put("/update", auth, updateCartItem);
router.delete("/remove/:cartItemId", auth, removeCartItem);
router.get("/my-cart", auth, getMyCart);
router.delete("/clear", auth, clearCart);

module.exports = router;
