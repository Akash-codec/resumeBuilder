const Resume = require("../models/Resume.js");
const ATSAnalysis = require("../models/ATSAnalysis.js");
const { calculateResumeCompletion } = require("../services/resumeMetrics.js");

const getOverview = async (req, res) => {
    const [resumes, atsSummary] = await Promise.all([
        Resume.find({ userId: req.user._id }).lean(),
        ATSAnalysis.aggregate([
            { $match: { userId: req.user._id } },
            { $group: { _id: null, count: { $sum: 1 }, average: { $avg: "$score" }, best: { $max: "$score" } } },
        ]),
    ]);

    const templateUsage = resumes.reduce((usage, resume) => {
        const theme = resume.template?.theme || "templateOne";
        usage[theme] = (usage[theme] || 0) + 1;
        return usage;
    }, {});
    const completionValues = resumes.map(calculateResumeCompletion);

    res.json({
        resumes: {
            total: resumes.length,
            exports: resumes.reduce((total, resume) => total + (resume.exportCount || 0), 0),
            averageCompletion: completionValues.length
                ? Math.round(completionValues.reduce((sum, value) => sum + value, 0) / completionValues.length)
                : 0,
            templateUsage,
        },
        ats: {
            totalAnalyses: atsSummary[0]?.count || 0,
            averageScore: atsSummary[0] ? Math.round(atsSummary[0].average) : 0,
            bestScore: atsSummary[0]?.best || 0,
        },
    });
};

module.exports = { getOverview };
