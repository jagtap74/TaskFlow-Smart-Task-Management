# TaskFlow – Smart Task Management Application

## Project Overview
TaskFlow is a full-stack task management application that helps users create, view, update, delete, search, and manage tasks efficiently.

## Features
- Create new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Update task status
- Set task priority (Low, Medium, High)
- Add task descriptions and due dates
- Search tasks by title
- Filter tasks by status
- Dashboard summary with task counts
- Form validation and error handling
- MongoDB database integration

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure
## Project Structure

```text
taskflow/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   └── package.json
├── screenshots/
├── demo/
├── .gitignore
└── README.md
```

## Application Architecture

1. React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes handle API requests.
4. Controllers process task operations.
5. Mongoose communicates with MongoDB Atlas.
6. Task data is stored and retrieved from MongoDB.

## Installation and Setup

### 1. Clone the Repository
```bash
git clone https://github.com/jagtap74/TaskFlow-Smart-Task-Management
cd TaskFlow-Smart-Task-Management
```


### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Validation
- Task title is required.
- Task title must contain between 3 and 100 characters.
- Priority and status values are validated.
- Due date must follow the YYYY-MM-DD format.
- Invalid calendar dates are rejected.
- Invalid Task IDs are handled with user-friendly error messages.
- Mongoose validation errors are handled.

## Database
MongoDB Atlas is used to store task information.

## Project Status
Core CRUD operations, search, filtering, dashboard summary, and basic validation have been implemented and tested.

## Testing
The following functionalities have been tested:

- Create a task
- View all tasks
- Update task details
- Delete a task
- Search tasks by title
- Filter tasks by status
- Validate empty and short task titles
- Validate due date format
- Reject invalid calendar dates in Create API
- Reject invalid calendar dates in Update API
- Accept valid due dates
- Clear due dates during task updates
- Handle invalid Task IDs in Update API
- Handle invalid Task IDs in Delete API

All core functionalities and API validations were manually tested using the browser and Postman.

## AI Development Experience (Code0)

Code0, the AI development tool, was used to review and improve the TaskFlow application during development.

### 1. Project Structure Review
- Used Code0 to review the project structure and folder organization.
- It helped identify areas for possible improvement.
- Independently verified the project files and folder structure.

### 2. Frontend Code Review
- Used Code0 to analyze the React frontend and Axios API integration.
- It explained task creation, editing, deletion, search, and filtering workflows.
- Independently tested these functionalities in the browser.

### 3. Backend API Review
- Used Code0 to review Express routes, controllers, and MongoDB model validation.
- It helped identify possible improvements in validation and error handling.
- Independently verified the API implementation and tested CRUD operations.

### 4. Error Handling Review
- Used Code0 to review the backend error responses.
- It suggested improvements for consistent API responses.
- Implemented the selected improvements and independently tested task creation and deletion.

Code0 was used as a development assistant. All suggested changes were reviewed, and the application functionality was manually verified.

### 5. Due Date Validation Review

- Used Code0 to review and improve backend due date validation.
- It helped implement strict YYYY-MM-DD format and calendar date validation.
- Independently tested valid and invalid dates using Postman.
- Verified that invalid dates are rejected by both Create and Update APIs.

## Demo Video

Watch the TaskFlow application demo:

[TaskFlow Demo Video](demo/TaskFlow-Demo.mp4)

## Screenshots


### 1. Dashboard
![Dashboard Top](screenshots/dashboard-top.png)
![Dashboard Bottom](screenshots/dashboard-bottom.png)

### 2. Add Task
![Add Task](screenshots/add-task.png)
![Add Task Success](screenshots/add-task-success.png)

### 3. Edit Task
![Edit Task Top](screenshots/edit-task-top.png)
![Edit Task Bottom](screenshots/edit-task-bottom.png)

### 4. Delete Task
![Delete Task Success](screenshots/delete-task-success.png)

## Known Limitations

- User authentication is not currently implemented.
- Search and status filtering are handled on the frontend.
- Pagination is not currently supported.
- Automated test cases are not configured. Manual testing was performed using the browser and Postman.