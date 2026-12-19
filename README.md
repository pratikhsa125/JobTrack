# JobTrack – Job Application Tracker

JobTrack is a MERN stack web application that helps users manage and track their job applications through a centralized dashboard.

Users can add, update, delete, search, filter, and monitor their job application progress.

## Features

- **Dashboard:** View total applications and application status statistics.
- **Job Management:** Create, view, update, and delete job applications.
- **Search:** Search by company name, job title, or location.
- **Filters:** Filter applications by application status, job type, and work mode.
- **Sorting:** Sort applications by newest or oldest first, or by company name (A–Z). Sorting is performed on the frontend.
- **Application Details:** Store salary, job link, application date, interview date, and notes.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API | REST API, Axios |
| Security | Helmet, CORS, dotenv |
| Tools | Git, GitHub, VS Code, Postman |

## Project Structure

The project is organized into frontend and backend folders.

```text
JobTrack/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas or local MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/pratikhsa125/JobTrack.git
cd JobTrack
```

### 2. Configure the backend

Open a terminal in the project folder and run:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Configure the frontend

Open a second terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api/jobs
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## REST API Documentation

**Base URL:**

```text
http://localhost:5000/api/jobs
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all job applications |
| GET | `/:id` | Retrieve a job application by ID |
| POST | `/` | Create a new job application |
| PUT | `/:id` | Update an existing job application |
| DELETE | `/:id` | Delete a job application |

### Example Request Body

The following is an example payload for creating a job application:

```json
{
  "companyName": "Infosys",
  "jobTitle": "Software Developer Intern",
  "location": "Pune",
  "jobType": "Internship",
  "workMode": "Hybrid",
  "status": "Applied",
  "salary": "15000",
  "jobLink": "https://example.com/job",
  "notes": "Applied through the company careers portal",
  "applicationDate": "2026-12-18",
  "interviewDate": null
}
```

The example fields correspond to the Job model. The application uses frontend validation and backend model validation to check job details.

Detailed response formats, HTTP status codes, and validation error examples are not yet documented.

## Security and Testing

- Environment variables are used for sensitive configuration.
- `.env` files are excluded from Git.
- CORS is currently restricted to `http://localhost:5173`.
- Helmet provides HTTP security headers.
- The MongoDB connection is established before the server starts listening.
- Manual verification of the application includes checking frontend-backend API communication and CRUD functionality.

**Current limitations:**

- Automated tests have not yet been implemented.
- User authentication and individual user data ownership have not yet been implemented.
- CORS currently uses a local frontend origin and needs configuration for production deployment.

## Future Enhancements

- User authentication and authorization.
- Individual user application management.
- Automated testing.
- Pagination and advanced analytics.
- Cloud deployment and interview reminders.

## Author

**Pratiksha Sawase**

[GitHub Profile](https://github.com/pratikhsa125)