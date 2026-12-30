# Task Buddy – Full Stack Task Management Application

Task Buddy is a full-stack task management application that helps users organize, manage and track their daily tasks. Users can create accounts, securely log in and manage their personal tasks through a simple and responsive interface.

## 🌐 Live Demo

- **Frontend:** https://task-buddy-frontend.onrender.com
- **Backend:** https://task-buddy-fullstack.onrender.com
- **GitHub Repository:** https://github.com/shivacharan63/task-buddy-fullstack

## ✨ Features

- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Create new tasks
- View personal tasks
- Mark tasks as completed or undo completion
- Delete individual tasks
- Clear all tasks
- Task priorities: High, Medium and Low
- Task categories: General, Work and Personal
- Progress tracking
- MongoDB database integration
- Responsive user interface

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- REST API
- JSON Web Token (JWT)
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

### Deployment and Tools
- Git and GitHub
- Render
- Visual Studio Code
- Postman / PowerShell for API testing

## 📁 Project Structure

```text
Task-Buddy-Project/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   └── ProgressTracker.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/shivacharan63/task-buddy-fullstack.git
cd task-buddy-fullstack
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Use your own MongoDB Atlas connection string and a strong secret. Never upload your actual `.env` file to GitHub.

### 5. Start the backend

From the backend folder:

```bash
npm run dev
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local frontend URL displayed by Vite, usually:

```text
http://localhost:5173/
```

## 🔐 Authentication

Task Buddy uses JWT authentication to protect task management API endpoints.

- Passwords are hashed before being stored.
- Users must log in to access their tasks.
- Protected API requests require a valid JWT token.
- Each user can access and manage only their own tasks.

## 🚀 Deployment

The application is deployed using Render.

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

## 👨‍💻 Author

**Shiva Charan**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/shivacharan63

## 📄 License

This project is created for educational and learning purposes.
