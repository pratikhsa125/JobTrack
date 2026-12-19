const helmet = require("helmet");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Database connection
const connectDB = require("./config/db");

// Job routes
const jobRoutes = require("./routes/jobRoutes");

// Initialize Express
const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(helmet());
app.use(express.json());
// API Routes
app.use("/api/jobs", jobRoutes);

// Health check API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to JobTrack API!"
    });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server only after successful database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`JobTrack server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
