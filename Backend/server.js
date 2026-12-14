require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./Config/db.js");

const authRoutes = require("./Routes/authRoutes.js");
const resumeRoutes = require("./Routes/resumeRoutes.js");
const atsRoutes = require("./Routes/atsRoutes.js");
const aiRoutes = require("./Routes/aiRoutes.js");
const analyticsRoutes = require("./Routes/analyticsRoutes.js");


const app = express();
app.set("trust proxy", 1);

// Middleware to handle CORS
app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);

// Connect DB
connectDB();

//Midleware
app.use(express.json({ limit: "1mb" }));

// Serve uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes); 
app.use("/api/ats", atsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/analytics", analyticsRoutes);
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.statusCode || (error.name === "MulterError" ? 400 : 500);
    res.status(status).json({ message: status === 500 ? "Server error" : error.message });
});


// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
