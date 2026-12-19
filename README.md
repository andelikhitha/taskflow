# TaskFlow – MERN Task Management Application

## 1. Project Overview

TaskFlow is a task management web application built using the MERN stack. It helps users create, manage, update, delete, and track their daily tasks through a simple interface.

## 2. Features

- Create, edit, and delete tasks.
- Set task priorities: High, Medium, and Low.
- Track task status: Pending, In Progress, and Completed.
- Search and filter tasks.
- Dashboard with task statistics.
- Light, dark, and midnight themes.
- Store theme preferences using browser local storage.
- Store task information in MongoDB Atlas.
- Backend input validation and error handling.

## 3. Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- CodeZero VS Code Extension
- PowerShell

## 4. Application Architecture

TaskFlow follows a client-server architecture.

- React provides the user interface.
- The frontend communicates with the backend using HTTP requests.
- Express.js handles API requests and routes.
- Mongoose manages database operations.
- MongoDB stores task information.

**Request Flow:**

React Frontend → Express API → Mongoose Model → MongoDB Database

## 5. Project Structure

```text
taskflow/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── screenshots/
│   ├── 01_Architecture_Review_Overview.png
│   ├── 01_Architecture_Review_Overview1.png
│   ├── 01_Architecture_Review_Overview2.png
│   ├── 01_Architecture_Review_Overview3.png
│   ├── 02_Architecture_Review_Improvements.png
│   ├── 02_Architecture_Review_Improvements1.png
│   ├── 04_Backend_API_Review.png
│   ├── 04_Backend_API_Review1.png
│   ├── 04_Backend_API_Review2.png
│   ├── 05_CodeZero_Task_Tree.png
│   ├── 06_Backend_Syntax_Verification.png
│   ├── 07_Backend_Running.png
│   ├── 08_API_Validation.png
│   ├── add-task.png
│   ├── dashboard.png
│   └── edit-task.png
├── .gitignore
└── README.md
```

The actual backend `.env` file is local configuration and is excluded from Git.

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB connection
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/andelikhitha/taskflow.git
cd taskflow
```

### Step 2: Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Use your own MongoDB Atlas connection string. Never commit the `.env` file or database credentials.

Start the backend:

```bash
npm start
```

Backend URL: `http://localhost:5000`

### Step 3: Setup the frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite development URL displayed in the terminal, usually:

`http://localhost:5173`

## 7. API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Fetch all tasks |
| POST | `/` | Create a task |
| PUT | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |

### API Validation

- Task titles must be non-empty strings.
- MongoDB ObjectIds are validated.
- Updates are restricted to approved task fields.
- Partial PUT updates are supported.
- Invalid requests return appropriate error responses.
- Missing tasks return a 404 response.
- Internal errors do not expose database details to clients.

## 8. Testing and Verification

The following checks were performed during development:

- Verified MongoDB Atlas connection.
- Checked backend startup.
- Tested invalid task title handling (HTTP 400).
- Tested invalid task ID handling (HTTP 400).
- Tested unsupported update field handling (HTTP 400).
- Tested partial task updates.
- Checked JavaScript syntax for backend files.
- Tested frontend task management workflows.

Both backend syntax checks completed successfully.

## 9. CodeZero and AI-Assisted Development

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

## 10. Current Limitations

- Task due dates are supported by the database model but are not currently exposed in the frontend.
- Some dashboard sections are placeholders and can be expanded in future versions.
- Automated backend test coverage can be improved.

## 11. Screenshots

### TaskFlow Dashboard

[View TaskFlow Dashboard](screenshots/dashboard.png)

### Add Task

[View Add Task Screenshot](screenshots/add-task.png)

### Edit Task

[View Edit Task Screenshot](screenshots/edit-task.png)

### CodeZero Architecture Review

[View Architecture Review](screenshots/01_Architecture_Review_Overview.png)

[View Architecture Review Details 1](screenshots/01_Architecture_Review_Overview1.png)

[View Architecture Review Details 2](screenshots/01_Architecture_Review_Overview2.png)

[View Architecture Review Details 3](screenshots/01_Architecture_Review_Overview3.png)

### Architecture Improvements

[View Architecture Improvements](screenshots/02_Architecture_Review_Improvements.png)

[View Architecture Improvements Details](screenshots/02_Architecture_Review_Improvements1.png)

### Backend API Review

[View Backend API Review](screenshots/04_Backend_API_Review.png)

[View Backend API Review Details 1](screenshots/04_Backend_API_Review1.png)

[View Backend API Review Details 2](screenshots/04_Backend_API_Review2.png)

### CodeZero Backend Hardening

[View CodeZero Task Tree](screenshots/05_CodeZero_Task_Tree.png)

### Backend Verification

[View Backend Syntax Verification](screenshots/06_Backend_Syntax_Verification.png)

[View Backend Running](screenshots/07_Backend_Running.png)

### API Validation

[View API Validation](screenshots/08_API_Validation.png)

## 12. Future Improvements

- Add user authentication and authorization.
- Add task due-date management.
- Add reminders and notifications.
- Improve automated backend testing.
- Add deployment and production configuration.

## 13. GitHub Repository

[TaskFlow – GitHub Repository](https://github.com/andelikhitha/taskflow)

Developed as a MERN Stack Software Developer Intern practical assessment.
