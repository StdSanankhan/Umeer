const jwt = require("jsonwebtoken");
const { getData, setData } = require("../config/localDb");

const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const { orders, products } = getData();
    
    const totalRevenue = orders.reduce((sum, order) => sum + (parseFloat(order.totalPrice) || 0), 0);
    const totalOrders = orders.length;
    const totalProducts = products.length;

    res.json({
      totalRevenue,
      totalOrders,
      totalProducts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSettings = async (req, res) => {
  const { settings } = getData();
  res.json(settings);
};

const updateSettings = async (req, res) => {
  const data = getData();
  if (req.body.cashOnDelivery !== undefined) data.settings.cashOnDelivery = req.body.cashOnDelivery;
  if (req.body.bankTransfer !== undefined) data.settings.bankTransfer = req.body.bankTransfer;
  if (req.body.showOffers !== undefined) data.settings.showOffers = req.body.showOffers;
  if (req.body.bankDetails !== undefined) data.settings.bankDetails = req.body.bankDetails;
  setData(data);
  res.json(data.settings);
};

const resetStats = async (req, res) => {
  try {
    const data = getData();
    data.orders = [];
    setData(data);
    res.json({ message: "Store history reset successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { adminLogin, getDashboardStats, getSettings, updateSettings, resetStats };
