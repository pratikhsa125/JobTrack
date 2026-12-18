
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
            minlength: [2, "Company name must contain at least 2 characters"],
            maxlength: [100, "Company name cannot exceed 100 characters"]
        },

        jobTitle: {
            type: String,
            required: [true, "Job title is required"],
            trim: true,
            minlength: [2, "Job title must contain at least 2 characters"],
            maxlength: [100, "Job title cannot exceed 100 characters"]
        },

        location: {
            type: String,
            trim: true,
            maxlength: [100, "Location cannot exceed 100 characters"],
            default: "Not specified"
        },

        jobType: {
            type: String,
            enum: ["Full-time", "Part-time", "Internship", "Contract"],
            default: "Full-time"
        },

        workMode: {
            type: String,
            enum: ["Remote", "On-site", "Hybrid"],
            default: "On-site"
        },

        applicationDate: {
            type: Date,
            default: Date.now,
            validate: {
                validator: function(value) {
                    return !value || value <= new Date();
                },
                message: "Application date cannot be in the future"
            }
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Shortlisted",
                "Interview",
                "Selected",
                "Rejected",
                "Withdrawn"
            ],
            default: "Applied"
        },

        jobLink: {
            type: String,
            trim: true,
            maxlength: [500, "Job link cannot exceed 500 characters"],
            validate: {
                validator: function(value) {
                    if (!value) return true;

                    try {
                        const url = new URL(value);
                        return ["http:", "https:"].includes(url.protocol);
                    } catch {
                        return false;
                    }
                },
                message: "Please provide a valid HTTP or HTTPS job link"
            }
        },

        salary: {
            type: String,
            trim: true,
            maxlength: [50, "Salary cannot exceed 50 characters"]
        },

        notes: {
            type: String,
            trim: true,
            maxlength: [1000, "Notes cannot exceed 1000 characters"]
        },

        interviewDate: {
            type: Date,
            default: null,
            validate: {
                validator: function(value) {
                    if (!value) return true;

                    const applicationDate = this.applicationDate;

                    return !applicationDate || value >= applicationDate;
                },
                message: "Interview date cannot be earlier than application date"
            }
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Job", jobSchema);
