const express = require("express");
const { registerUser, loginUser, getUserProfile } = require("../Controllers/authController.js");
const { protect } = require("../middleware/authMiddleware.js");
const upload = require("../middleware/uploadMiddleware.js");
const { isValidImageFile, removeUploadedFiles } = require("../utils/imageValidation.js");

const router = express.Router();

// Auth Routes
router.post("/register", registerUser);     // Register User
router.post("/login", loginUser);           // Login User
router.get("/profile", protect, getUserProfile);

// Upload image
router.post("/upload-image", upload.single("image"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }
    if (!isValidImageFile(req.file.path, req.file.mimetype)) {
        removeUploadedFiles([req.file]);
        return res.status(400).json({ message: "Uploaded image content is invalid" });
    }

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    res.status(200).json({ imageUrl });
});

module.exports = router;
