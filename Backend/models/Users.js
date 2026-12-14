const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        name: {type: String, required: true, trim: true, maxlength: 80},
        email: {type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 254},
        password: {type: String, required: true},
        profileImageURL: {type: String, default: null},
    },
    {timestamps: true}
);

module.exports = mongoose.model("User", UserSchema)
