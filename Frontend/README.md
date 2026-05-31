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
