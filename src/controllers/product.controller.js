const { Op } = require("sequelize");

const Product = require("../models/product.model");
const { v4: uuid } = require("uuid");

// CREATE PRODUCT (Seller/Admin)
exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      stock,
      sku,
      categoryId,
      images,
      tags,
      specifications,
    } = req.body;

    const slug = name.toLowerCase().replace(/ /g, "-");

    const product = await Product.create({
      productId: uuid(),
      name,
      slug,
      description,
      price,
      discountPrice,
      stock,
      sku,
      categoryId,
      sellerId: req.user.userId, // logged in seller
      images,
      tags,
      specifications,
    });

    res.status(201).json({
      message: "Product created",
      product,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL PRODUCTS (Public Access)
   // <-- add this at the top

exports.getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const offset = (page - 1) * limit;

    const products = await Product.findAndCountAll({
      where: {
        name: { [Op.like]: `%${search}%` }
      },
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      total: products.count,
      page: parseInt(page),
      pages: Math.ceil(products.count / limit),
      data: products.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET SINGLE PRODUCT
exports.getProductById = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findOne({
      where: { productId: id },
    });

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE PRODUCT (Owner/Admin)
exports.updateProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findOne({ where: { productId: id } });

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    // check ownership (only seller who created OR admin)
    if (req.user.role !== "admin" && req.user.userId !== product.sellerId) {
      return res.status(403).json({ message: "You cannot update this product" });
    }

    await Product.update(req.body, {
      where: { productId: id },
    });

    res.json({ message: "Product updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findOne({ where: { productId: id } });

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    if (req.user.role !== "admin" && req.user.userId !== product.sellerId) {
      return res.status(403).json({ message: "You cannot delete this product" });
    }

    await Product.destroy({ where: { productId: id } });

    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
