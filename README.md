\# TaskFlow â€“ MERN Task Management Application



\## 1. Project Overview



TaskFlow is a task management web application built using the MERN stack. It allows users to create, manage, update, delete, and track their daily tasks through a simple and user-friendly interface.



The application provides task organization, priority management, search, filtering, dashboard statistics, and theme customization.



\## 2. Features



\- Create new tasks with title, description, and priority.

\- Edit existing tasks.

\- Delete tasks.

\- Update task status: Pending, In Progress, and Completed.

\- Set task priorities: High, Medium, and Low.

\- Search and filter tasks.

\- View dashboard task statistics.

\- Switch between available themes.

\- Store theme preferences using browser local storage.

\- Validate API inputs and handle errors safely.



\## 3. Technologies Used



\*\*Frontend\*\*

\- React.js

\- Vite

\- JavaScript

\- CSS

\- HTML



\*\*Backend\*\*

\- Node.js

\- Express.js



\*\*Database\*\*

\- MongoDB Atlas

\- Mongoose



\*\*Development Tools\*\*

\- Visual Studio Code

\- Git and GitHub

\- CodeZero VS Code Extension

\- Postman / PowerShell for API testing



\## 4. Application Architecture



TaskFlow follows a client-server architecture.



1\. The React frontend provides the user interface.

2\. The frontend communicates with the backend using HTTP requests.

3\. Express.js handles API requests and routes.

4\. Mongoose manages database operations.

5\. MongoDB stores task information.



\### Request Flow



React Frontend â†’ Express API â†’ Mongoose Model â†’ MongoDB Database



\## 5. Project Structure



```text

taskflow/

â”œâ”€â”€ backend/

â”‚   â”œâ”€â”€ models/

â”‚   â”‚   â””â”€â”€ Task.js

â”‚   â”œâ”€â”€ routes/

â”‚   â”‚   â””â”€â”€ taskRoutes.js

â”‚   â”œâ”€â”€ server.js

â”‚   â”œâ”€â”€ package.json

â”‚   â””â”€â”€ .env.example

â”œâ”€â”€ frontend/

â”‚   â”œâ”€â”€ src/

â”‚   â”‚   â”œâ”€â”€ App.jsx

â”‚   â”‚   â”œâ”€â”€ App.css

â”‚   â”‚   â””â”€â”€ main.jsx

â”‚   â””â”€â”€ package.json

â”œâ”€â”€ .gitignore

â””â”€â”€ README.md

```



\## 6. Installation and Setup



\### Prerequisites



\- Node.js and npm

\- MongoDB Atlas account or MongoDB connection

\- Git



\### Step 1: Clone the repository



```bash

git clone https://github.com/andelikhitha/taskflow.git

cd taskflow

```



\### Step 2: Setup the backend



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

```



Replace the MongoDB URI with your own connection string. Never commit your `.env` file.



Start the backend:



```bash

npm start

```



The backend runs at:



`http://localhost:5000`



\### Step 3: Setup the frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the Vite development URL shown in the terminal, usually:



`http://localhost:5173`



\## 7. API Endpoints



Base URL: `http://localhost:5000/api/tasks`



| Method | Endpoint | Description |

|---|---|---|

| GET | `/` | Fetch all tasks |

| POST | `/` | Create a task |

| PUT | `/:id` | Update a task |

| DELETE | `/:id` | Delete a task |



\### API Validation



\- Task titles must be non-empty strings.

\- MongoDB ObjectIds are validated.

\- Updates are restricted to approved task fields.

\- Partial PUT updates are supported.

\- Invalid requests return appropriate error responses.

\- Missing tasks return a 404 response.

\- Internal errors do not expose database details to clients.



\## 8. Testing and Verification



The following checks were performed:



\- Node.js syntax checks for backend files.

\- Task creation through the API.

\- Blank-title validation.

\- Invalid MongoDB ID validation.

\- Partial task updates.

\- Rejection of unsupported-only update fields.

\- Task deletion.

\- Frontend task management workflow checks.



Both backend syntax checks completed successfully.



\## 9. CodeZero and AI-Assisted Development



The CodeZero VS Code extension was used during development to review and improve the application.



\### Tasks performed using CodeZero



\*\*Activity 1: Application Architecture Review\*\*

\- Analyzed frontend and backend structure.

\- Reviewed API communication and database integration.

\- Identified areas for improvement.



\*\*Activity 2: Backend API Review\*\*

\- Reviewed CRUD operations.

\- Identified validation and error-handling improvements.

\- Reviewed MongoDB ObjectId handling and update behavior.



\*\*Activity 3: Backend Hardening\*\*

\- Improved task input validation.

\- Added MongoDB ObjectId validation.

\- Restricted updates to approved fields.

\- Improved API error responses.

\- Improved MongoDB startup failure handling.



\### Independent Verification



Reviewed the generated code, ran Node.js syntax checks, and manually tested important API operations.



CodeZero assisted with code analysis and implementation, while the changes were reviewed and tested independently.



\## 10. Current Limitations



\- Task due dates are supported by the database model but are not currently exposed in the frontend.

\- Some dashboard sections are placeholders and can be expanded in future versions.



\## 11. Future Improvements



\- Add user authentication and authorization.

\- Add task due-date management.

\- Add reminders and notifications.

\- Improve automated backend testing.

\- Add deployment and production configuration.



\## 12. GitHub Repository



\[TaskFlow â€“ GitHub Repository](https://github.com/andelikhitha/taskflow)



\---



\*\*Developed as a MERN Stack Software Developer Intern practical assessment.\*\*
