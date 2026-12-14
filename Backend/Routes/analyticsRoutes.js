const express = require("express");
const { getOverview } = require("../Controllers/analyticsController.js");
const { protect } = require("../middleware/authMiddleware.js");

const router = express.Router();
router.get("/overview", protect, getOverview);

module.exports = router;
