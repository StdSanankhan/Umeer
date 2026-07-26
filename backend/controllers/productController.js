const { getData, setData } = require("../config/localDb");

// @desc    Get all products
const getProducts = async (req, res) => {
  try {
    const { products } = getData();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product
const getProductById = async (req, res) => {
  try {
    const { products } = getData();
    const product = products.find(p => p.id == req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create product
const createProduct = async (req, res) => {
  try {
    const data = getData();
    const newProduct = { 
      id: Date.now(), 
      ...req.body,
      price: parseFloat(req.body.price) || 0 
    };
    data.products.push(newProduct);
    setData(data);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update product
const updateProduct = async (req, res) => {
  try {
    const data = getData();
    const index = data.products.findIndex(p => p.id == req.params.id);
    if (index !== -1) {
      data.products[index] = { 
        ...data.products[index], 
        ...req.body,
        price: req.body.price ? parseFloat(req.body.price) : data.products[index].price
      };
      setData(data);
      res.json(data.products[index]);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product
const deleteProduct = async (req, res) => {
  try {
    const data = getData();
    data.products = data.products.filter(p => p.id != req.params.id);
    setData(data);
    res.json({ message: "Product removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
