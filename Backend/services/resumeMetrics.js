const hasText = (value) => typeof value === "string" && value.trim().length > 0;

const calculateResumeCompletion = (resume) => {
    const checks = [
        hasText(resume.profileInfo?.fullName) && hasText(resume.profileInfo?.summary),
        hasText(resume.contactInfo?.email) && hasText(resume.contactInfo?.phone),
        resume.workExperience?.some((item) => hasText(item.company) && hasText(item.role)),
        resume.education?.some((item) => hasText(item.degree) && hasText(item.institution)),
        resume.skills?.some((item) => hasText(item.name)),
        resume.projects?.some((item) => hasText(item.title) && hasText(item.description)),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
};

module.exports = { calculateResumeCompletion };
