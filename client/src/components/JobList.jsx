
import React from "react";

const JobList = ({ jobs, onDelete, onEdit }) => {
    if (jobs.length === 0) {
        return (
            <div className="empty-state">
                <h3>No job applications yet</h3>
                <p>Add your first job application to get started.</p>
            </div>
        );
    }

    return (
        <div className="job-list">
            <h2>My Applications ({jobs.length})</h2>

            {jobs.map((job) => (
                <div className="job-card" key={job._id}>
                    <div className="job-card-header">
                        <div>
                            <h3>{job.companyName}</h3>
                            <p>{job.jobTitle}</p>
                        </div>

                        <span className={`status ${job.status.toLowerCase()}`}>
                            {job.status}
                        </span>
                    </div>

                    <div className="job-details">
                        <p><strong>Location:</strong> {job.location || "Not specified"}</p>
                        <p><strong>Job Type:</strong> {job.jobType}</p>
                        <p><strong>Work Mode:</strong> {job.workMode}</p>
                        <p>
                            <strong>Applied:</strong>{" "}
                            {job.applicationDate
                                ? new Date(job.applicationDate).toLocaleDateString()
                                : "Not specified"}
                        </p>
                        <p><strong>Salary:</strong> {job.salary || "Not specified"}</p>
                    </div>

                    {job.notes && (
                        <p className="job-notes">
                            <strong>Notes:</strong> {job.notes}
                        </p>
                    )}

                    <div className="job-actions">
                        {job.jobLink && (
                            <a href={job.jobLink} target="_blank" rel="noreferrer">
                                View Job
                            </a>
                        )}

                        <button onClick={() => onEdit(job)}>
                            Edit
                        </button>

                        <button
                            className="delete-button"
                            onClick={() => onDelete(job._id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default JobList;
