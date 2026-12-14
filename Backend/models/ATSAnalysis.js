const mongoose = require("mongoose");

const ATSAnalysisSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
        resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume", default: null },
        sourceFileName: { type: String, required: true, trim: true, maxlength: 180 },
        jobTitle: { type: String, trim: true, maxlength: 100, default: "" },
        score: { type: Number, required: true, min: 0, max: 100 },
        label: { type: String, required: true, enum: ["Excellent", "Strong", "Fair", "Needs work"] },
        breakdown: {
            jobMatch: { type: Number, default: 0 },
            sections: { type: Number, default: 0 },
            contact: { type: Number, default: 0 },
            content: { type: Number, default: 0 },
            readability: { type: Number, default: 0 },
        },
        matchedKeywords: [{ type: String }],
        missingKeywords: [{ type: String }],
        foundSections: [{ type: String }],
        recommendations: [{ type: String }],
        metrics: {
            wordCount: { type: Number, default: 0 },
            keywordMatchRate: { type: Number, default: 0 },
        },
    },
    { timestamps: true }
);

ATSAnalysisSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("ATSAnalysis", ATSAnalysisSchema);
