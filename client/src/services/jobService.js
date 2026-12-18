
import axios from "axios";

const API_URL = "http://localhost:5000/api/jobs";

// Get all job applications
export const getAllJobs = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Get a single job application
export const getJobById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Create a job application
export const createJob = async (jobData) => {
    const response = await axios.post(API_URL, jobData);
    return response.data;
};

// Update a job application
export const updateJob = async (id, jobData) => {
    const response = await axios.put(`${API_URL}/${id}`, jobData);
    return response.data;
};

// Delete a job application
export const deleteJob = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};