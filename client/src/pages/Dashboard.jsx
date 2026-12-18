
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import JobForm from "../components/JobForm";
import JobList from "../components/JobList";

import {
    getAllJobs,
    createJob,
    updateJob,
    deleteJob
} from "../services/jobService";

const Dashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [jobTypeFilter, setJobTypeFilter] = useState("All");
    const [workModeFilter, setWorkModeFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    // Fetch applications
    const fetchJobs = async () => {
        try {
            setLoading(true);
            const response = await getAllJobs();
            setJobs(response.data);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load job applications. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    // Add or update application
    const handleSaveJob = async (jobData) => {
        try {
            const isEditing = Boolean(editingJob);

            if (isEditing) {
                await updateJob(editingJob._id, jobData);
            } else {
                await createJob(jobData);
            }

            setShowForm(false);
            setEditingJob(null);
            setError("");
            setSuccess(
                isEditing
                    ? "Application updated successfully!"
                    : "Application added successfully!"
            );

            await fetchJobs();
        } catch (err) {
            throw new Error(
                err.response?.data?.message ||
                "Unable to save application. Please try again."
            );
        }
    };

    // Delete application
    const handleDeleteJob = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) return;

        try {
            await deleteJob(id);
            setSuccess("Application deleted successfully!");
            setError("");
            await fetchJobs();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete application."
            );
        }
    };

    // Edit application
    const handleEditJob = (job) => {
        setSuccess("");
        setError("");
        setEditingJob(job);
        setShowForm(true);
    };

    // Clear filters
    const clearFilters = () => {
        setSearchTerm("");
        setStatusFilter("All");
        setJobTypeFilter("All");
        setWorkModeFilter("All");
        setSortBy("newest");
    };

    // Statistics
    const totalJobs = jobs.length;
    const appliedJobs = jobs.filter(job => job.status === "Applied").length;
    const interviewJobs = jobs.filter(job => job.status === "Interview").length;
    const selectedJobs = jobs.filter(job => job.status === "Selected").length;
    const rejectedJobs = jobs.filter(job => job.status === "Rejected").length;

    // Search and filters
    const filteredJobs = jobs.filter((job) => {
        const search = searchTerm.toLowerCase().trim();

        const matchesSearch =
            (job.companyName || "").toLowerCase().includes(search) ||
            (job.jobTitle || "").toLowerCase().includes(search) ||
            (job.location || "").toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "All" || job.status === statusFilter;

        const matchesJobType =
            jobTypeFilter === "All" || job.jobType === jobTypeFilter;

        const matchesWorkMode =
            workModeFilter === "All" || job.workMode === workModeFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesJobType &&
            matchesWorkMode
        );
    });

    // Sorting
    const sortedJobs = [...filteredJobs].sort((a, b) => {
        if (sortBy === "oldest") {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }

        if (sortBy === "company") {
            return (a.companyName || "").localeCompare(b.companyName || "");
        }

        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return (
        <div className="dashboard">
            <Navbar
                onAddClick={() => {
                    setSuccess("");
                    setError("");
                    setEditingJob(null);
                    setShowForm(true);
                }}
            />

            <main className="dashboard-content" id="dashboard">
                <div className="dashboard-heading">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Track and manage your job applications.</p>
                    </div>
                </div>

                {error && (
                    <div className="error-message" role="alert">
                        {error}
                        <button onClick={() => setError("")}>×</button>
                    </div>
                )}

                {success && (
                    <div className="success-message" role="status">
                        {success}
                        <button onClick={() => setSuccess("")}>×</button>
                    </div>
                )}

                {/* Statistics */}
                <section className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Applications</h3>
                        <p>{totalJobs}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Applied</h3>
                        <p>{appliedJobs}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Interviews</h3>
                        <p>{interviewJobs}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Selected</h3>
                        <p>{selectedJobs}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Rejected</h3>
                        <p>{rejectedJobs}</p>
                    </div>
                </section>

                {/* Add/Edit Form */}
                {showForm && (
                    <section className="form-section">
                        <JobForm
                            key={editingJob?._id || "new"}
                            onJobAdded={handleSaveJob}
                            initialData={editingJob}
                        />

                        <button onClick={() => {
                            setShowForm(false);
                            setEditingJob(null);
                        }}>
                            Cancel
                        </button>
                    </section>
                )}

                {/* Applications */}
                <section id="applications">
                    <h2>Recent Applications</h2>

                    <div className="filter-section">
                        <input
                            type="text"
                            placeholder="Search company, job title or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Applied">Applied</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Withdrawn">Withdrawn</option>
                        </select>

                        <select
                            value={jobTypeFilter}
                            onChange={(e) => setJobTypeFilter(e.target.value)}
                        >
                            <option value="All">All Job Types</option>
                            <option value="Internship">Internship</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                        </select>

                        <select
                            value={workModeFilter}
                            onChange={(e) => setWorkModeFilter(e.target.value)}
                        >
                            <option value="All">All Work Modes</option>
                            <option value="Remote">Remote</option>
                            <option value="On-site">On-site</option>
                            <option value="Hybrid">Hybrid</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="company">Company A–Z</option>
                        </select>

                        <button
                            type="button"
                            className="clear-filter-button"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>
                    </div>

                    {loading ? (
                        <p className="loading-message">
                            Loading applications...
                        </p>
                    ) : (
                        <JobList
                            jobs={sortedJobs}
                            onDelete={handleDeleteJob}
                            onEdit={handleEditJob}
                        />
                    )}

                    {!loading && jobs.length > 0 && sortedJobs.length === 0 && (
                        <p className="empty-state">
                            No applications match your search or selected filters.
                        </p>
                    )}
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
