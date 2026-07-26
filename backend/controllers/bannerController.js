const { getData, setData } = require("../config/localDb");

// @desc    Get all banner products
const getBanners = async (req, res) => {
  try {
    const { banners } = getData();
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create banner product
const createBanner = async (req, res) => {
  try {
    const data = getData();
    const newBanner = { id: Date.now(), ...req.body };
    data.banners.push(newBanner);
    setData(data);
    res.status(201).json(newBanner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update banner product
const updateBanner = async (req, res) => {
  try {
    const data = getData();
    const index = data.banners.findIndex(b => b.id == req.params.id);
    if (index !== -1) {
      data.banners[index] = { ...data.banners[index], ...req.body };
      setData(data);
      res.json(data.banners[index]);
    } else {
      res.status(404).json({ message: "Banner not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete banner product
const deleteBanner = async (req, res) => {
  try {
    const data = getData();
    data.banners = data.banners.filter(b => b.id != req.params.id);
    setData(data);
    res.json({ message: "Banner removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBanners, createBanner, updateBanner, deleteBanner };
