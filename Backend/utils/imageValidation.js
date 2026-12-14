const fs = require("node:fs");

const isValidImageFile = (filePath, mimetype) => {
    const header = Buffer.alloc(8);
    const descriptor = fs.openSync(filePath, "r");
    try {
        fs.readSync(descriptor, header, 0, header.length, 0);
    } finally {
        fs.closeSync(descriptor);
    }

    if (mimetype === "image/png") return header.equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    return header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
};

const removeUploadedFiles = (files) => {
    for (const file of files.filter(Boolean)) {
        if (file.path && fs.existsSync(file.path)) fs.unlinkSync(file.path);
    }
};

module.exports = { isValidImageFile, removeUploadedFiles };
