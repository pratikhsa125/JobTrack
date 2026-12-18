
const mongoose = require("mongoose");
const Job = require("../models/Job");

// Helper: Validate MongoDB ID
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Helper: Handle validation errors
const handleError = (res, error) => {
    if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map(
            (item) => item.message
        );

        return res.status(400).json({
            success: false,
            message: messages.join(", ")
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid data format"
        });
    }

    console.error("Job Controller Error:", error.message);

    return res.status(500).json({
        success: false,
        message: "An internal server error occurred"
    });
};

// Create a new job application
const createJob = async (req, res) => {
    try {
        const job = await Job.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Job application created successfully",
            data: job
        });
    } catch (error) {
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return handleError(res, error);
        }

        return handleError(res, error);
    }
};

// Get all job applications
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Get a single job application
const getJobById = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: job
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Update a job application
const updateJob = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        // Update only fields present in the request
        const allowedFields = [
            "companyName",
            "jobTitle",
            "location",
            "jobType",
            "workMode",
            "applicationDate",
            "status",
            "jobLink",
            "salary",
            "notes",
            "interviewDate"
        ];

        allowedFields.forEach((field) => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                job.set(field, req.body[field]);
            }
        });

        await job.save();

        return res.status(200).json({
            success: true,
            message: "Job application updated successfully",
            data: job
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Delete a job application
const deleteJob = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job application deleted successfully"
        });
    } catch (error) {
        return handleError(res, error);
    }
};

module.exports = {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
};
