const fs = require("fs")
const path = require("path")
const Resume = require("../models/Resume.js")
const { isValidImageFile, removeUploadedFiles } = require("../utils/imageValidation.js");

const uploadResumeImages = async (req, res) => {
    const newThumbnail = req.files?.thumbnail?.[0];
    const newProfileImage = req.files?.profileImage?.[0];
    const uploadedFiles = [newThumbnail, newProfileImage];

    if (!uploadedFiles.some(Boolean)) return res.status(400).json({ message: "No image uploaded" });
    if (uploadedFiles.some((file) => file && !isValidImageFile(file.path, file.mimetype))) {
        removeUploadedFiles(uploadedFiles);
        return res.status(400).json({ message: "Uploaded image content is invalid" });
    }

    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
        removeUploadedFiles(uploadedFiles);
        return res.status(404).json({ message: "Resume not found or unauthorized" });
    }

    const uploadsFolder = path.join(__dirname, "..", "uploads");
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    if (newThumbnail) {
        if (resume.thumbnailLink) {
            const oldThumbnail = path.join(uploadsFolder, path.basename(resume.thumbnailLink));
            if (fs.existsSync(oldThumbnail)) fs.unlinkSync(oldThumbnail);
        }
        resume.thumbnailLink = `${baseUrl}/uploads/${newThumbnail.filename}`;
    }

    if (newProfileImage) {
        if (resume.profileInfo?.profilePreviewUrl) {
            const oldProfile = path.join(uploadsFolder, path.basename(resume.profileInfo.profilePreviewUrl));
            if (fs.existsSync(oldProfile)) fs.unlinkSync(oldProfile);
        }
        resume.profileInfo.profilePreviewUrl = `${baseUrl}/uploads/${newProfileImage.filename}`;
    }

    await resume.save();
    res.json({
        message: "Images uploaded successfully",
        thumbnailLink: resume.thumbnailLink,
        profilePreviewUrl: resume.profileInfo.profilePreviewUrl,
    });
};

module.exports = {uploadResumeImages};
