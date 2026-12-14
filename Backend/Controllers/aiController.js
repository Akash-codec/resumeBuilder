const { TASK_INSTRUCTIONS, generateResumeContent } = require("../services/aiService.js");

const generateSuggestion = async (req, res) => {
    const type = String(req.body.type || "");
    const content = String(req.body.content || "").trim();
    const jobTitle = String(req.body.jobTitle || "").trim();
    const jobDescription = String(req.body.jobDescription || "").trim();

    if (!TASK_INSTRUCTIONS[type]) return res.status(400).json({ message: "Unsupported writing task" });
    if (content.length < 20 || content.length > 6_000) {
        return res.status(400).json({ message: "Candidate information must be between 20 and 6000 characters" });
    }
    if (jobTitle.length > 100 || jobDescription.length > 8_000) {
        return res.status(400).json({ message: "Target role information is too long" });
    }

    const suggestion = await generateResumeContent({ type, content, jobTitle, jobDescription });
    res.json({ suggestion });
};

module.exports = { generateSuggestion };
