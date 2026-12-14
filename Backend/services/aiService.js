const TASK_INSTRUCTIONS = {
    summary: "Write one concise professional resume summary of 45-70 words. Use only supplied facts and do not invent metrics, employers, skills, or qualifications.",
    experience: "Rewrite the supplied experience as 3-5 concise achievement bullets. Start with varied action verbs. Preserve facts and never invent metrics.",
    skills: "Return a concise comma-separated list of relevant skills supported by the supplied background and target role. Do not invent experience.",
};

const buildPrompt = ({ type, content, jobTitle = "", jobDescription = "" }) => [
    `Task: ${TASK_INSTRUCTIONS[type]}`,
    jobTitle ? `Target role: ${jobTitle}` : "",
    jobDescription ? `Job description:\n${jobDescription}` : "",
    `Candidate information:\n${content}`,
].filter(Boolean).join("\n\n");

const extractOutputText = (response) => (response.output || [])
    .flatMap((item) => item.content || [])
    .filter((item) => item.type === "output_text")
    .map((item) => item.text)
    .join("\n")
    .trim();

const generateResumeContent = async (input) => {
    if (!process.env.OPENAI_API_KEY) {
        const error = new Error("AI writing is not configured on this server");
        error.statusCode = 503;
        throw error;
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: process.env.OPENAI_MODEL || "gpt-6-astra",
            instructions: "You are a careful resume-writing assistant. Return only the requested resume content in plain text.",
            input: buildPrompt(input),
            max_output_tokens: 500,
            store: false,
        }),
        signal: AbortSignal.timeout(30_000),
    });

    const data = await response.json();
    if (!response.ok) {
        const error = new Error(data.error?.message || "AI writing request failed");
        error.statusCode = response.status >= 500 ? 502 : response.status;
        throw error;
    }

    const suggestion = extractOutputText(data);
    if (!suggestion) {
        const error = new Error("AI writing returned no usable text");
        error.statusCode = 502;
        throw error;
    }
    return suggestion;
};

module.exports = { TASK_INSTRUCTIONS, buildPrompt, extractOutputText, generateResumeContent };
