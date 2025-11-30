const Cart = require("../models/cart.model");
const CartItem = require("../models/cartItem.model");
const Product = require("../models/product.model");
const Order = require("../models/order.model");
const OrderItem = require("../models/orderItem.model");
const { v4: uuid } = require("uuid");

exports.placeOrder = async (req, res) => {
  try {
    const userId = req.user.userId;

    // 1. Fetch user's cart
    const cart = await Cart.findOne({
      where: { userId },
      include: {
        model: CartItem,
        include: Product
      }
    });

    if (!cart || cart.CartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2. Calculate total amount
    let totalAmount = 0;
    cart.CartItems.forEach(item => {
      totalAmount += item.quantity * item.Product.price;
    });

    // 3. Create Order
    const order = await Order.create({
      orderId: uuid(),
      userId,
      totalAmount
    });

    // 4. Create Order Items and reduce stock
    for (let item of cart.CartItems) {
      await OrderItem.create({
        orderItemId: uuid(),
        orderId: order.orderId,
        productId: item.productId,
        quantity: item.quantity,
        priceAtPurchase: item.Product.price
      });

      // reduce stock
      item.Product.stock -= item.quantity;
      await item.Product.save();
    }

    // 5. Clear Cart
    await CartItem.destroy({ where: { cartId: cart.cartId } });

    res.json({
      message: "Order placed successfully",
      orderId: order.orderId,
      totalAmount,
      items: cart.CartItems
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getMyOrders = async (req, res) => {
  try {
    const userId = req.user.userId;

    const orders = await Order.findAll({
      where: { userId },
      include: [
        {
          model: OrderItem,
          include: [Product]  // ⭐ IMPORTANT — show product details
        }
      ],
      order: [["createdAt", "DESC"]]
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({
      where: { orderId },
      include: [
        {
          model: OrderItem,
          include: [Product]
        }
      ]
    });

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
