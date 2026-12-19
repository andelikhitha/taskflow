# TaskFlow – Task Management Application

TaskFlow is a MERN stack task management application that helps users organize, track, and manage their daily tasks through a simple and interactive interface.

## Features

- Create, edit, and delete tasks.
- Set task priorities: High, Medium, and Low.
- Track task status: Pending, In Progress, and Completed.
- Search and filter tasks.
- Dashboard with task statistics.
- Light, dark, and midnight themes.
- Store task information in MongoDB Atlas.
- Backend input validation and error handling.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- CodeZero VS Code Extension

## Application Architecture

The application follows a client-server architecture.

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. Express routes process the API requests.
4. Mongoose communicates with MongoDB Atlas.
5. The backend returns JSON responses to the frontend.

## Project Structure

```text
taskflow/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/andelikhitha/taskflow.git
cd taskflow
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Use your own MongoDB Atlas connection string. Never commit the `.env` file.

### 3. Start the backend

```bash
npm start
```

Backend runs at:

`http://localhost:5000`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all tasks |
| POST | `/` | Create a new task |
| PUT | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |

### Backend Validation

- Validates task titles.
- Checks MongoDB ObjectId format.
- Restricts updates to approved fields.
- Supports partial task updates.
- Validates task status and priority using the Mongoose schema.
- Returns appropriate HTTP status codes for invalid requests and missing tasks.
- Handles database and server errors with client-safe messages.

## Testing and Verification

The following checks were performed during development:

- Verified MongoDB Atlas connection.
- Checked backend startup.
- Tested invalid task title handling (HTTP 400).
- Tested invalid task ID handling (HTTP 400).
- Tested unsupported update field handling (HTTP 400).
- Checked JavaScript syntax for backend files.
- Tested the frontend task management workflows.

## CodeZero AI-Assisted Development

The CodeZero VS Code extension was used during development to review and improve the application.

### Activity 1: Application Architecture Review

CodeZero analyzed the frontend, backend, database model, API communication, and project structure.

**Outcome:** Understood the application architecture and identified areas for improvement.

### Activity 2: Backend API Review

CodeZero reviewed the CRUD endpoints, request validation, MongoDB ID handling, and error handling.

**Outcome:** Identified improvements related to input validation, update restrictions, and API error responses.

### Activity 3: Backend Hardening

CodeZero assisted in implementing backend improvements, including:

- Task title validation.
- MongoDB ObjectId validation.
- Allowlisting permitted update fields.
- Preserving partial PUT updates.
- Improved API error responses.
- MongoDB startup failure handling.

**Independent verification:** Reviewed the modified backend files, ran Node.js syntax checks, and manually tested API validation responses.

**Files modified:** `backend/routes/taskRoutes.js` and `backend/server.js`.

## Future Improvements

- Add user authentication and authorization.
- Add task due-date reminders.
- Improve automated backend testing.
- Add task categories and additional reporting features.

## Author

Developed as part of the Frigga Cloud Labs Software Developer Intern practical assessment.

GitHub: https://github.com/andelikhitha/taskflow