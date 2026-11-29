const dns = require("dns");

// MongoDB DNS Resolution Fix
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const studentRoutes = require("./routes/studentRoutes");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
// Student Routes
app.use("/api/students", studentRoutes);

// Welcome Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Misbah Student Management System API is running!"
    });
});

// Test Route
app.get("/api/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is working successfully!"
    });
});

// Server Configuration
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();