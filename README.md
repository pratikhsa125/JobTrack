# JobTrack – Job Application Tracker

JobTrack is a MERN stack web application that helps users manage and track their job applications through a centralized dashboard.

Users can add, update, delete, search, filter, and monitor their job application progress.

## Features

- **Dashboard:** View total applications and application status statistics.
- **Job Management:** Create, view, update, and delete applications.
- **Search:** Search by company name, job title, or location.
- **Filters:** Filter by application status, job type, and work mode.
- **Sorting:** Organize applications by date.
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
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

**Prerequisites:** Node.js, npm, MongoDB Atlas or local MongoDB, and Git.

**1. Clone the repository**

```bash
git clone https://github.com/pratikhsa125/JobTrack.git
cd JobTrack
```

**2. Configure the backend**

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

**3. Configure the frontend**

Open a second terminal from the project root:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api/jobs
```

Start the frontend:

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

## REST API Endpoints

Base URL: `http://localhost:5000/api/jobs`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all applications |
| GET | `/:id` | Get an application by ID |
| POST | `/` | Create an application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

## Security and Testing

- Environment variables are used for sensitive configuration.
- `.env` files are excluded from Git.
- CORS is restricted to the frontend origin.
- Helmet provides HTTP security headers.
- MongoDB connection is verified before server startup.
- CRUD operations and API communication have been manually tested.
- Server dependency audit reported zero vulnerabilities at the time of verification.

## Future Enhancements

- User authentication and authorization.
- Individual user application management.
- Automated testing.
- Pagination and advanced analytics.
- Cloud deployment and interview reminders.

## Author

**Pratiksha Sawase**

[GitHub Profile](https://github.com/pratikhsa125)

## License

Developed as a software development learning and assessment project.