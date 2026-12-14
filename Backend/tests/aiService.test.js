const test = require("node:test");
const assert = require("node:assert/strict");
const { buildPrompt, extractOutputText } = require("../services/aiService.js");

test("buildPrompt keeps candidate facts and target role together", () => {
    const prompt = buildPrompt({ type: "summary", content: "React developer with two projects", jobTitle: "Frontend Developer" });
    assert.match(prompt, /Frontend Developer/);
    assert.match(prompt, /React developer/);
    assert.match(prompt, /do not invent/i);
});

test("extractOutputText aggregates only text outputs", () => {
    const text = extractOutputText({
        output: [
            { type: "reasoning", content: [] },
            { type: "message", content: [{ type: "output_text", text: "First" }, { type: "output_text", text: "Second" }] },
        ],
    });
    assert.equal(text, "First\nSecond");
});
