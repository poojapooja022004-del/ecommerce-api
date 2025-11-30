const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Product = sequelize.define("Product", {
  productId: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },

  slug: {
    type: DataTypes.STRING(220),
    allowNull: false
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },

  discountPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },

  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },

  sku: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  categoryId: {
    type: DataTypes.UUID,
    allowNull: false,
  },

  sellerId: {
    type: DataTypes.UUID,
    allowNull: false,
  },

  images: {
    type: DataTypes.JSON,
    defaultValue: [],
  },

  tags: {
    type: DataTypes.JSON,
    defaultValue: [],
  },

  specifications: {
    type: DataTypes.JSON,
    defaultValue: {},
  },

  rating: {
    type: DataTypes.DECIMAL(2, 1),
    defaultValue: 0.0,
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

module.exports = Product;
