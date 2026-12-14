const test = require("node:test");
const assert = require("node:assert/strict");
const { extractKeywords, resumeToText, scoreResumeText } = require("../services/atsService.js");

const completeResume = `
Akash Kumar akash@example.com +91 9876543210 https://linkedin.com/in/akash
Professional Summary
Full stack developer focused on accessible web applications.
Experience
Developed and optimized a React dashboard, reducing load time by 35 percent and serving 500 users.
Education
Master of Computer Applications
Skills
JavaScript React Node.js Express MongoDB Git
Projects
Built a resume builder and implemented secure authentication.
Certifications
Web development certificate
`;

test("extractKeywords removes filler words and ranks repeated terms", () => {
    const keywords = extractKeywords("React developer. React and Node developer building React applications with MongoDB.");
    assert.equal(keywords[0], "react");
    assert.ok(keywords.includes("node"));
    assert.ok(!keywords.includes("with"));
});

test("scoreResumeText returns an explainable score and job keyword gaps", () => {
    const result = scoreResumeText(completeResume, "Seeking a React Node MongoDB developer with TypeScript and AWS experience");
    assert.ok(result.score >= 60 && result.score <= 100);
    assert.equal(result.breakdown.jobMatch > 0, true);
    assert.ok(result.matchedKeywords.includes("react"));
    assert.ok(result.missingKeywords.includes("typescript"));
    assert.equal(result.metrics.wordCount > 40, true);
    assert.equal(result.foundSections.includes("experience"), true);
});

test("scoreResumeText identifies a sparse resume", () => {
    const result = scoreResumeText("Akash Kumar akash@example.com Skills JavaScript");
    assert.ok(result.score < 50);
    assert.ok(result.recommendations.length >= 3);
});

test("resumeToText converts meaningful portal sections without inventing empty ones", () => {
    const text = resumeToText({
        profileInfo: { fullName: "Asha Kumar", designation: "Developer", summary: "Built accessible React interfaces." },
        contactInfo: { email: "asha@example.com", phone: "+91 99999 99999" },
        skills: [{ name: "React" }, { name: "Node.js" }],
        projects: [],
    });

    assert.match(text, /Profile Summary/);
    assert.match(text, /Skills\nReact Node\.js/);
    assert.doesNotMatch(text, /Projects/);
});
