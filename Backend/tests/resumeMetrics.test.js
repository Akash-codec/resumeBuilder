const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateResumeCompletion } = require("../services/resumeMetrics.js");

test("calculateResumeCompletion counts only meaningful sections", () => {
    const completion = calculateResumeCompletion({
        profileInfo: { fullName: "Akash", summary: "Developer" },
        contactInfo: { email: "a@example.com", phone: "1234567890" },
        workExperience: [{ company: "", role: "" }],
        education: [{ degree: "MCA", institution: "IGNOU" }],
        skills: [{ name: "React" }],
        projects: [{ title: "Resume Builder", description: "Full stack application" }],
    });
    assert.equal(completion, 83);
});
