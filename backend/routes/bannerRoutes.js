const express = require("express");
const router = express.Router();
const { getBanners, createBanner, updateBanner, deleteBanner } = require("../controllers/bannerController");

router.route("/")
  .get(getBanners)
  .post(createBanner);

router.route("/:id")
  .put(updateBanner)
  .delete(deleteBanner);

module.exports = router;
