const { getData, setData } = require("../config/localDb");

// @desc    Get all reviews
const getReviews = async (req, res) => {
  try {
    const { reviews } = getData();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new review
const createReview = async (req, res) => {
  try {
    const data = getData();
    const newReview = { id: Date.now(), ...req.body };
    data.reviews.push(newReview);
    setData(data);
    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete review
const deleteReview = async (req, res) => {
  try {
    const data = getData();
    data.reviews = data.reviews.filter(r => r.id != req.params.id);
    setData(data);
    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getReviews, createReview, deleteReview };
