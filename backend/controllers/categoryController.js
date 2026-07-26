const { getData, setData } = require("../config/localDb");

// @desc    Get all categories
const getCategories = async (req, res) => {
  try {
    const { categories } = getData();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new category
const createCategory = async (req, res) => {
  try {
    const data = getData();
    const newCategory = { id: Date.now(), ...req.body };
    data.categories.push(newCategory);
    setData(data);
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update category
const updateCategory = async (req, res) => {
  try {
    const data = getData();
    const index = data.categories.findIndex(c => c.id == req.params.id);
    if (index !== -1) {
      data.categories[index] = { ...data.categories[index], ...req.body };
      setData(data);
      res.json(data.categories[index]);
    } else {
      res.status(404).json({ message: "Category not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete category
const deleteCategory = async (req, res) => {
  try {
    const data = getData();
    data.categories = data.categories.filter(c => c.id != req.params.id);
    setData(data);
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
