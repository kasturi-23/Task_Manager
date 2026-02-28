
# Task Manager

A full-stack **Task Management Web Application** built with **Node.js**, **Express**, and **MongoDB**. It supports user authentication (register/login) and allows users to create, view, edit, and delete tasks through a clean browser-based interface.

---

## 🚀 Features

- User Registration & Login with JWT Authentication
- Create, Read, Update, and Delete (CRUD) Tasks
- Tasks are scoped per authenticated user
- RESTful API with Express.js
- MongoDB database with Mongoose models
- Clean frontend with vanilla HTML, CSS, and JavaScript

---

## Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Backend    | Node.js, Express.js     |
| Database   | MongoDB, Mongoose       |
| Auth       | JWT (JSON Web Tokens)   |
| Frontend   | HTML, CSS, JavaScript   |
| API Testing| Postman                 |

---

## Project Structure

```
Task_Manager/
├── controller/
│   ├── auth.js          # Register & Login logic
│   ├── tasks.js         # Task CRUD logic
│   └── db/
│       └── connect.js   # MongoDB connection
├── models/
│   ├── login.js         # User schema
│   └── task.js          # Task schema
├── routes/
│   └── tasks.js         # API routes
├── public/
│   ├── index.html       # Home page
│   ├── login.html       # Login page
│   ├── register.html    # Register page
│   ├── task.html        # Task view page
│   ├── browser-app.js   # Frontend JS
│   ├── edit-task.js     # Edit task JS
│   └── main.css         # Stylesheet
├── app.js               # Entry point
├── package.json
└── .gitignore
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kasturi-23/Task_Manager.git
   cd Task_Manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=3000
   ```

4. **Run the application**
   ```bash
   node app.js
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 🔗 API Endpoints

### Auth Routes
| Method | Endpoint            | Description       |
|--------|---------------------|-------------------|
| POST   | `/api/v1/auth/register` | Register a new user |
| POST   | `/api/v1/auth/login`    | Login a user        |

### Task Routes *(Protected)*
| Method | Endpoint                  | Description         |
|--------|---------------------------|---------------------|
| GET    | `/api/v1/tasks`           | Get all tasks       |
| POST   | `/api/v1/tasks`           | Create a new task   |
| GET    | `/api/v1/tasks/:id`       | Get a single task   |
| PATCH  | `/api/v1/tasks/:id`       | Update a task       |
| DELETE | `/api/v1/tasks/:id`       | Delete a task       |

---

## API Testing with Postman

All API endpoints were tested using **[Postman](https://www.postman.com/)**.

### How to Test

1. **Download & Install** [Postman](https://www.postman.com/downloads/)

2. **Register a User**
   - Method: `POST`
   - URL: `http://localhost:3000/api/v1/auth/register`
   - Body (JSON):
     ```json
     {
       "name": "Kasturi",
       "email": "kasturi@example.com",
       "password": "yourpassword"
     }
     ```

3. **Login to Get JWT Token**
   - Method: `POST`
   - URL: `http://localhost:3000/api/v1/auth/login`
   - Body (JSON):
     ```json
     {
       "email": "kasturi@example.com",
       "password": "yourpassword"
     }
     ```
   - Copy the `token` from the response.

4. **Use Token for Protected Routes**
   - In Postman, go to the **Authorization** tab
   - Select **Bearer Token**
   - Paste your JWT token

5. **Create a Task**
   - Method: `POST`
   - URL: `http://localhost:3000/api/v1/tasks`
   - Body (JSON):
     ```json
     {
       "title": "My First Task",
       "completed": false
     }
     ```

6. **Get All Tasks**
   - Method: `GET`
   - URL: `http://localhost:3000/api/v1/tasks`

---

## 📸 Pages

- **`/login.html`** – User login
- **`/register.html`** – User registration
- **`/task.html`** – View & manage tasks

---

## 👩‍💻 Author

**Kasturi** – [@kasturi-23](https://github.com/kasturi-23)
