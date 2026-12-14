const multer = require("multer");

const uploadResumePdf = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
        fields: 4,
        fieldSize: 12_000,
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== "application/pdf") {
            return cb(Object.assign(new Error("Only PDF resumes are supported"), { statusCode: 400 }));
        }
        cb(null, true);
    },
});

module.exports = uploadResumePdf;
