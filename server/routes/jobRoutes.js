
const express = require("express");
const router = express.Router();

const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

// Create a job application
router.post("/", createJob);

// Get all job applications
router.get("/", getAllJobs);

// Get a single job application
router.get("/:id", getJobById);

// Update a job application
router.put("/:id", updateJob);

// Delete a job application
router.delete("/:id", deleteJob);

module.exports = router;
