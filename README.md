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

1. React provides the user interface.
2. The frontend communicates with the backend using HTTP requests.
3. Express.js handles API requests and routes.
4. Mongoose manages database operations.
5. MongoDB stores task information.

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
<<<<<<< HEAD
│   └── package.json
=======
│   ├── package.json
│   └── .gitignore
>>>>>>> f496fb8 (Add assessment screenshots and update README)
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
<<<<<<< HEAD
├── .gitignore
└── README.md
```

The actual backend `.env` file is local configuration and is excluded from Git.

## 6. Installation and Setup
=======
├── screenshots/
└── README.md
```

**Note:** The backend `.env` file contains the MongoDB connection string. It is stored locally and excluded from Git.

## Installation and Setup
>>>>>>> f496fb8 (Add assessment screenshots and update README)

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

<<<<<<< HEAD
## 10. Current Limitations

- Task due dates are supported by the database model but are not currently exposed in the frontend.
- Some dashboard sections are placeholders and can be expanded in future versions.
- Automated backend test coverage can be improved.

## 11. Future Improvements
=======
## Screenshots

Add the screenshots captured during development to the `screenshots` folder.

### TaskFlow Dashboard

[View TaskFlow Dashboard](screenshots/dashboard.png)

### CodeZero Architecture Review

[View Architecture Review](screenshots/01_Architecture_Review_Overview.png)

### CodeZero Backend API Review

[View Backend API Review](screenshots/04_Backend_API_Review.png)

### CodeZero Backend Hardening

[View Architecture Improvements](screenshots/02_Architecture_Review_Improvements.png)

### Backend Verification

[View Backend Syntax Verification](screenshots/06_Backend_Syntax_Verification.png)

[View Backend Running](screenshots/07_Backend_Running.png)

### API Validation

[View API Validation](screenshots/08_API_Validation.png)

## Future Improvements
>>>>>>> f496fb8 (Add assessment screenshots and update README)

- Add user authentication and authorization.
- Add task due-date management.
- Add reminders and notifications.
- Improve automated backend testing.
- Add deployment and production configuration.

## 12. GitHub Repository

[TaskFlow – GitHub Repository](https://github.com/andelikhitha/taskflow)

---

**Developed as a MERN Stack Software Developer Intern practical assessment.**