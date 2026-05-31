# Auth + Task Management API

REST API with user authentication and task management. Built with Node.js, Express, MongoDB, JWT.

---

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT (JSON Web Token)
- bcryptjs

---

## Project Structure

```
Backend/
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── middlewares/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   └── app.js
├── server.js
├── .env
└── package.json
```

---

## Setup

**Requirements:** Node.js, MongoDB running locally or Atlas URI

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
PORT=5000
MONGO_URI=mongodb://localhost:27017/auth-task-db
JWT_SECRET=your_secret_key_here

# 3. Start server
npm run dev
```

---

## API Endpoints

### Auth Routes

| Method | Route              | Description         | Auth Required |
| ------ | ------------------ | ------------------- | ------------- |
| POST   | /api/auth/register | Register new user   | No            |
| POST   | /api/auth/login    | Login and get token | No            |
| POST   | /api/auth/logout   | Logout              | Yes           |

### Task Routes

| Method | Route          | Description     | Auth Required |
| ------ | -------------- | --------------- | ------------- |
| POST   | /api/tasks     | Create task     | Yes           |
| GET    | /api/tasks     | Get all tasks   | Yes           |
| GET    | /api/tasks/:id | Get single task | Yes           |
| PUT    | /api/tasks/:id | Update task     | Yes           |
| DELETE | /api/tasks/:id | Delete task     | Yes           |

---

## Request Examples

### Register

```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@gmail.com",
  "password": "123456"
}
```

### Login

```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@gmail.com",
  "password": "123456"
}

Response:
{
  "message": "Login successful",
  "token": "eyJhbGc..."
}
```

### Create Task

```
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Buy groceries"
}
```

### Update Task

```
PUT /api/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true
}
```

---

## Status Codes

| Code | Meaning          |
| ---- | ---------------- |
| 200  | OK               |
| 201  | Created          |
| 400  | validation error |
| 401  | Unauthorized     |
| 404  | Not found        |
| 500  | Server error     |

# Task Manager Frontend

React frontend for the Auth + Task Management API. Built with React, Tailwind CSS, Axios, React Router.

---

## Tech Stack

- React (Vite)
- Tailwind CSS
- Axios
- React Router DOM

---

## Project Structure

```
Frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Tasks.jsx
│   ├── components/
│   │   └── PrivateRoute.jsx
│   ├── utils/
│   │   └── api.js
│   └── App.jsx
├── index.html
└── package.json
```

---

## Setup

**Requirements:** Node.js, Backend server running on port 5000

```bash
# 1. Install dependencies
npm install

# 2. Start the app
npm run dev
```

App runs on `http://localhost:5173`

---

## Pages

| Route     | Page           | Protected |
| --------- | -------------- | --------- |
| /login    | Login form     | No        |
| /register | Register form  | No        |
| /tasks    | Task dashboard | Yes       |

---

## Features

- User register and login
- JWT token stored in localStorage
- Protected route — No tasks show without login
- Task create, complete toggle, delete
- Logout — clear localstorage

---

## Environment

Backend URL `api.js` set in this:

```js
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});
```
