const Category = require("../models/category.model");
const { v4: uuid } = require("uuid");

exports.createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    const slug = name.toLowerCase().replace(/ /g, "-");

    const category = await Category.create({
      categoryId: uuid(),
      name,
      slug,
      description,
    });

    res.status(201).json({ message: "Category created", category });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategories = async (req, res) => {
  const categories = await Category.findAll();
  res.json(categories);
};

exports.updateCategory = async (req, res) => {
  try {
    const id = req.params.id;

    const updated = await Category.update(req.body, {
      where: { categoryId: id },
    });

    res.json({ message: "Category updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;

    await Category.destroy({ where: { categoryId: id } });

    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
