const express = require("express");
const { generateSuggestion } = require("../Controllers/aiController.js");
const { protect } = require("../middleware/authMiddleware.js");

const router = express.Router();

router.post("/suggest", protect, generateSuggestion);

module.exports = router;
