const Cart = require("../models/cart.model");
const CartItem = require("../models/cartItem.model");
const Product = require("../models/product.model");
const { v4: uuid } = require("uuid");

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Step 1: Check if product exists
    const product = await Product.findOne({ where: { productId } });
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Step 2: Find existing cart OR create a new one
    let cart = await Cart.findOne({ where: { userId: req.user.userId } });

    if (!cart) {
      cart = await Cart.create({
        cartId: uuid(),
        userId: req.user.userId,
      });
    }

    // Step 3: Check if item already exists
    let cartItem = await CartItem.findOne({
      where: { cartId: cart.cartId, productId },
    });

    if (cartItem) {
      // update quantity
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      // create new item WITH PRICE
      cartItem = await CartItem.create({
        cartItemId: uuid(),
        cartId: cart.cartId,
        productId,
        quantity,
        priceAtPurchase: product.price,  // <--- FIXED HERE
      });
    }

    res.status(200).json({ message: "Item added to cart", cartItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.updateCartItem = async (req, res) => {
  try {
    const { cartItemId, quantity } = req.body;

    const cartItem = await CartItem.findOne({ where: { cartItemId } });

    if (!cartItem)
      return res.status(404).json({ message: "Cart item not found" });

    cartItem.quantity = quantity;
    await cartItem.save();

    res.json({ message: "Cart item updated", cartItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.removeCartItem = async (req, res) => {
  try {
    const { cartItemId } = req.params;

    const deleted = await CartItem.destroy({ where: { cartItemId } });

    if (!deleted)
      return res.status(404).json({ message: "Item not found" });

    res.json({ message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getMyCart = async (req, res) => {
  try {
    // Find cart
    const cart = await Cart.findOne({
      where: { userId: req.user.userId },
      include: {
        model: CartItem,
        include: Product,   // also show product info
      },
    });

    if (!cart) return res.json({ items: [], total: 0 });

    // Calculate total price
    let total = 0;
    cart.CartItems.forEach((item) => {
      total += item.quantity * item.Product.price;
    });

    res.json({
      cartId: cart.cartId,
      items: cart.CartItems,
      total,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ where: { userId: req.user.userId } });

    if (!cart) return res.json({ message: "Cart is already empty" });

    await CartItem.destroy({ where: { cartId: cart.cartId } });

    res.json({ message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


