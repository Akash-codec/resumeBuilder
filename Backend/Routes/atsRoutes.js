const express = require("express");
const { analyzeResume, getAnalysisHistory, getAnalysisSummary } = require("../Controllers/atsController.js");
const { protect } = require("../middleware/authMiddleware.js");
const uploadResumePdf = require("../middleware/pdfUploadMiddleware.js");

const router = express.Router();

router.post("/analyze", protect, uploadResumePdf.single("resume"), analyzeResume);
router.get("/history", protect, getAnalysisHistory);
router.get("/summary", protect, getAnalysisSummary);

module.exports = router;
