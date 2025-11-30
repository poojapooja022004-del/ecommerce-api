const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const { connectDB, sequelize } = require("./config/database");

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// ---------------------------------------------
// ROUTES
// ---------------------------------------------
const authRoutes = require("./routes/auth.routes");
const categoryRoutes = require("./routes/category.routes");
const productRoutes = require("./routes/product.routes");
const userRoutes = require("./routes/user.routes");
const cartRoutes = require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");

// Mount all routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cart", cartRoutes);

// IMPORTANT FIX
app.use("/api/order", orderRoutes);   // <--- FIXED (NOT /api/orders)

app.get("/", (req, res) => {
  res.send("E-Commerce API Running...");
});

// ---------------------------------------------
// DATABASE RELATIONS
// ---------------------------------------------
const Cart = require("./models/cart.model");
const CartItem = require("./models/cartItem.model");
const Product = require("./models/product.model");
const Order = require("./models/order.model");
const OrderItem = require("./models/orderItem.model");

// Cart relations
Cart.hasMany(CartItem, { foreignKey: "cartId" });
CartItem.belongsTo(Cart, { foreignKey: "cartId" });

// Product ↔ CartItem relation
Product.hasMany(CartItem, { foreignKey: "productId" });
CartItem.belongsTo(Product, { foreignKey: "productId" });

// Order relations
Order.hasMany(OrderItem, { foreignKey: "orderId" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

OrderItem.belongsTo(Product, { foreignKey: "productId" });

// ---------------------------------------------
// START SERVER
// ---------------------------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
  await sequelize.sync({ alter: true });
});
