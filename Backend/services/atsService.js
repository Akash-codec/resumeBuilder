const STOP_WORDS = new Set([
    "about", "after", "again", "also", "and", "are", "been", "being", "but", "can",
    "candidate", "company", "could", "from", "have", "into", "job", "more", "must", "our",
    "role", "should", "that", "the", "their", "them", "they", "this", "through", "using",
    "what", "when", "where", "which", "while", "will", "with", "work", "years", "your"
]);

const SECTION_PATTERNS = {
    summary: /\b(summary|profile|objective|about me)\b/i,
    experience: /\b(experience|employment|work history|professional history)\b/i,
    education: /\b(education|academic|qualification)\b/i,
    skills: /\b(skills|technologies|technical skills|competencies)\b/i,
    projects: /\b(projects|portfolio|selected work)\b/i,
    certifications: /\b(certifications?|licenses?|courses?)\b/i,
};

const ACTION_VERBS = [
    "achieved", "built", "created", "delivered", "designed", "developed", "implemented",
    "improved", "increased", "led", "managed", "optimized", "reduced", "resolved", "scaled"
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const words = (text) => (text.toLowerCase().match(/[a-z0-9][a-z0-9+#.-]*/g) || []);

const extractKeywords = (jobDescription, limit = 20) => {
    const counts = new Map();

    for (const word of words(jobDescription)) {
        const keyword = word.replace(/^[.-]+|[.-]+$/g, "");
        if (keyword.length < 3 || STOP_WORDS.has(keyword) || /^\d+$/.test(keyword)) continue;
        counts.set(keyword, (counts.get(keyword) || 0) + 1);
    }

    return [...counts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, limit)
        .map(([keyword]) => keyword);
};

const resumeToText = (resume) => {
    const lines = [];
    const add = (label, values) => {
        const content = values.flat(Infinity).filter((value) => String(value || "").trim()).join(" ").trim();
        if (content) lines.push(`${label}\n${content}`);
    };

    add("Profile Summary", [resume.profileInfo?.fullName, resume.profileInfo?.designation, resume.profileInfo?.summary]);
    add("Contact", Object.values(resume.contactInfo || {}));
    add("Experience", (resume.workExperience || []).map((item) => Object.values(item || {})));
    add("Education", (resume.education || []).map((item) => Object.values(item || {})));
    add("Skills", (resume.skills || []).map((item) => item?.name));
    add("Projects", (resume.projects || []).map((item) => Object.values(item || {})));
    add("Certifications", (resume.certificates || []).map((item) => Object.values(item || {})));
    add("Languages", (resume.languages || []).map((item) => item?.name));
    add("Interests", resume.interests || []);
    return lines.join("\n\n");
};

const scoreResumeText = (resumeText, jobDescription = "") => {
    const text = resumeText.replace(/\s+/g, " ").trim();
    const lowerText = text.toLowerCase();
    const resumeWords = words(text);
    const resumeVocabulary = new Set(resumeWords);
    const wordCount = resumeWords.length;

    const foundSections = Object.entries(SECTION_PATTERNS)
        .filter(([, pattern]) => pattern.test(text))
        .map(([name]) => name);
    const missingSections = Object.keys(SECTION_PATTERNS).filter((name) => !foundSections.includes(name));

    const contactChecks = {
        email: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text),
        phone: /(?:\+?\d[\d\s().-]{7,}\d)/.test(text),
        professionalLink: /linkedin\.com|github\.com|https?:\/\//i.test(text),
    };

    const actionVerbCount = ACTION_VERBS.filter((verb) => lowerText.includes(verb)).length;
    const quantifiedAchievements = (text.match(/\b\d+(?:\.\d+)?%|\b\d+[+x]?\b/gi) || []).length;
    const contentScore = clamp(
        (wordCount >= 250 && wordCount <= 900 ? 12 : wordCount >= 150 ? 8 : 3)
        + clamp(actionVerbCount, 0, 5)
        + clamp(quantifiedAchievements, 0, 3),
        0,
        20
    );
    const sectionScore = Math.round((foundSections.length / Object.keys(SECTION_PATTERNS).length) * 25);
    const contactScore = Object.values(contactChecks).filter(Boolean).length * 5;
    const readabilityScore = clamp(
        (wordCount >= 150 ? 5 : 2)
        + (wordCount <= 1000 ? 3 : 1)
        + (text.length / Math.max(wordCount, 1) < 12 ? 2 : 0),
        0,
        10
    );

    const jobKeywords = jobDescription.trim().length >= 40 ? extractKeywords(jobDescription) : [];
    const matchedKeywords = jobKeywords.filter((keyword) => resumeVocabulary.has(keyword));
    const missingKeywords = jobKeywords.filter((keyword) => !resumeVocabulary.has(keyword));
    const keywordMatchRate = jobKeywords.length ? matchedKeywords.length / jobKeywords.length : 0;
    const jobMatchScore = jobKeywords.length ? Math.round(keywordMatchRate * 30) : 0;

    const baseScore = sectionScore + contactScore + contentScore + readabilityScore;
    const score = clamp(Math.round(jobKeywords.length ? baseScore + jobMatchScore : (baseScore / 70) * 100), 0, 100);

    const recommendations = [];
    if (missingSections.length) recommendations.push(`Add clear ${missingSections.join(", ")} section${missingSections.length > 1 ? "s" : ""}.`);
    if (!contactChecks.email || !contactChecks.phone) recommendations.push("Include both a professional email address and phone number.");
    if (!contactChecks.professionalLink) recommendations.push("Add a LinkedIn, GitHub, portfolio, or other professional link.");
    if (wordCount < 250) recommendations.push("Add specific experience and project evidence; the extracted résumé text is brief.");
    if (wordCount > 900) recommendations.push("Tighten the résumé; unusually long résumés are harder for recruiters to scan.");
    if (actionVerbCount < 3) recommendations.push("Start more achievement bullets with strong action verbs.");
    if (quantifiedAchievements < 2) recommendations.push("Quantify at least two achievements with percentages, counts, time, or cost impact.");
    if (missingKeywords.length) recommendations.push(`Use relevant missing terms naturally where truthful: ${missingKeywords.slice(0, 6).join(", ")}.`);
    if (!recommendations.length) recommendations.push("The résumé is well structured; review every keyword for accuracy before submitting.");

    const label = score >= 85 ? "Excellent" : score >= 70 ? "Strong" : score >= 50 ? "Fair" : "Needs work";

    return {
        score,
        label,
        breakdown: {
            jobMatch: jobMatchScore,
            sections: sectionScore,
            contact: contactScore,
            content: contentScore,
            readability: readabilityScore,
        },
        matchedKeywords,
        missingKeywords,
        foundSections,
        recommendations: recommendations.slice(0, 6),
        metrics: {
            wordCount,
            keywordMatchRate: Math.round(keywordMatchRate * 100),
        },
    };
};

module.exports = { extractKeywords, resumeToText, scoreResumeText };
