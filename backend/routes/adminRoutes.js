const express = require("express");
const router = express.Router();
const { adminLogin, getDashboardStats, getSettings, updateSettings, resetStats } = require("../controllers/adminController");

router.post("/login", adminLogin);
router.get("/stats", getDashboardStats);
router.get("/settings", getSettings);
router.put("/settings", updateSettings);
router.delete("/reset", resetStats);

module.exports = router;
