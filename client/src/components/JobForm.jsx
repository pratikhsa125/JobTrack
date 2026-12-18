
import React, { useState } from "react";

const getInitialFormData = (job) => ({
    companyName: job?.companyName || "",
    jobTitle: job?.jobTitle || "",
    location: job?.location || "",
    jobType: job?.jobType || "Internship",
    workMode: job?.workMode || "On-site",
    status: job?.status || "Applied",
    salary: job?.salary || "",
    jobLink: job?.jobLink || "",
    notes: job?.notes || "",
    applicationDate: job?.applicationDate
        ? new Date(job.applicationDate).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
    interviewDate: job?.interviewDate
        ? new Date(job.interviewDate).toISOString().split("T")[0]
        : ""
});

const JobForm = ({ onJobAdded, initialData }) => {
    const [formData, setFormData] = useState(() =>
        getInitialFormData(initialData)
    );

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        if (!formData.companyName.trim()) {
            return "Company name is required.";
        }

        if (!formData.jobTitle.trim()) {
            return "Job title is required.";
        }

        if (formData.applicationDate &&
            formData.applicationDate > new Date().toISOString().split("T")[0]) {
            return "Application date cannot be in the future.";
        }

        if (
            formData.interviewDate &&
            formData.applicationDate &&
            formData.interviewDate < formData.applicationDate
        ) {
            return "Interview date cannot be earlier than application date.";
        }

        if (formData.jobLink.trim()) {
            try {
                const url = new URL(formData.jobLink);
                if (!["http:", "https:"].includes(url.protocol)) {
                    return "Job link must use HTTP or HTTPS.";
                }
            } catch {
                return "Please enter a valid job URL.";
            }
        }

        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            await onJobAdded({
                ...formData,
                companyName: formData.companyName.trim(),
                jobTitle: formData.jobTitle.trim(),
                location: formData.location.trim(),
                jobLink: formData.jobLink.trim()
            });
        } catch (err) {
            setError(err.message || "Failed to save job application.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="job-form">
            <h2>
                {initialData ? "Edit Job Application" : "Add Job Application"}
            </h2>

            {error && <p className="error-message">{error}</p>}

            <label>Company Name *</label>
            <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
                maxLength="100"
                required
            />

            <label>Job Title *</label>
            <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="Enter job title"
                maxLength="100"
                required
            />

            <label>Location</label>
            <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
                maxLength="100"
            />

            <label>Job Type</label>
            <select name="jobType" value={formData.jobType} onChange={handleChange}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
            </select>

            <label>Work Mode</label>
            <select name="workMode" value={formData.workMode} onChange={handleChange}>
                <option value="Remote">Remote</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
            </select>

            <label>Application Date</label>
            <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                max={new Date().toISOString().split("T")[0]}
                onChange={handleChange}
            />

            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
                <option value="Withdrawn">Withdrawn</option>
            </select>

            <label>Job Link</label>
            <input
                type="url"
                name="jobLink"
                value={formData.jobLink}
                onChange={handleChange}
                placeholder="https://example.com/job"
            />

            <label>Salary / Stipend</label>
            <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g. 15000/month"
                maxLength="50"
            />

            <label>Interview Date</label>
            <input
                type="date"
                name="interviewDate"
                value={formData.interviewDate}
                onChange={handleChange}
            />

            <label>Notes</label>
            <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes"
                rows="3"
                maxLength="1000"
            />

            <button type="submit" disabled={loading}>
                {loading
                    ? "Saving..."
                    : initialData
                        ? "Update Application"
                        : "Add Application"}
            </button>
        </form>
    );
};

export default JobForm;
