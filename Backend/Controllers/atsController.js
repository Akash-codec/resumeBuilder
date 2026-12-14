const pdfParse = require("pdf-parse");
const mongoose = require("mongoose");
const ATSAnalysis = require("../models/ATSAnalysis.js");
const Resume = require("../models/Resume.js");
const { resumeToText, scoreResumeText } = require("../services/atsService.js");

const analyzeResume = async (req, res) => {
    if (!req.file && !req.body.resumeId) return res.status(400).json({ message: "Choose a saved resume or upload a PDF" });
    if (req.file && req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
        return res.status(400).json({ message: "The uploaded file is not a valid PDF" });
    }

    const jobDescription = String(req.body.jobDescription || "").trim();
    const jobTitle = String(req.body.jobTitle || "").trim();
    const resumeId = req.body.resumeId || null;

    if (jobDescription.length > 12_000) return res.status(400).json({ message: "Job description is too long" });
    if (jobTitle.length > 100) return res.status(400).json({ message: "Job title is too long" });
    let savedResume = null;
    if (resumeId) {
        if (!mongoose.isValidObjectId(resumeId)) return res.status(400).json({ message: "Invalid resume id" });
        savedResume = await Resume.findOne({ _id: resumeId, userId: req.user._id }).lean();
        if (!savedResume) return res.status(404).json({ message: "Resume not found or unauthorized" });
    }

    // pdf.js reads buffer.buffer whole, ignoring byteOffset; a pooled Buffer would hand it neighbouring bytes
    const parsed = req.file ? await pdfParse(new Uint8Array(req.file.buffer)) : null;
    const resumeText = (req.file ? parsed.text : resumeToText(savedResume)).trim();
    if (resumeText.length < 80) {
        return res.status(422).json({ message: req.file
            ? "Not enough text could be read. Upload a text-based PDF instead of a scanned image."
            : "This saved resume needs more content before it can be analysed." });
    }

    const result = scoreResumeText(resumeText, jobDescription);
    const analysis = await ATSAnalysis.create({
        userId: req.user._id,
        resumeId,
        sourceFileName: req.file?.originalname || `${savedResume.title} (portal)`,
        jobTitle,
        ...result,
    });

    res.status(201).json(analysis);
};

const getAnalysisHistory = async (req, res) => {
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 20);
    const analyses = await ATSAnalysis.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();
    res.json(analyses);
};

const getAnalysisSummary = async (req, res) => {
    const [summary] = await ATSAnalysis.aggregate([
        { $match: { userId: req.user._id } },
        { $group: { _id: null, totalAnalyses: { $sum: 1 }, averageScore: { $avg: "$score" }, bestScore: { $max: "$score" } } },
    ]);

    res.json({
        totalAnalyses: summary?.totalAnalyses || 0,
        averageScore: summary ? Math.round(summary.averageScore) : 0,
        bestScore: summary?.bestScore || 0,
    });
};

module.exports = { analyzeResume, getAnalysisHistory, getAnalysisSummary };
