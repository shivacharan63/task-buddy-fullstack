
import { useState, useEffect } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ProgressTracker from "./components/ProgressTracker";

import "./App.css";

// LIVE RENDER BACKEND URL
const API_URL = "https://task-buddy-fullstack.onrender.com/api";

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [tasks, setTasks] = useState([]);
  const [mode, setMode] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // FETCH TASKS FROM MONGODB
  const fetchTasks = async (authToken) => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch tasks");
      }

      setTasks(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      fetchTasks(token);
    }
  }, [token]);

  // REGISTER USER
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setMessage("Registration successful! Please login.");
      setMode("login");
      setName("");
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // LOGIN USER
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);
      setPassword("");
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
    setTasks([]);
    setEmail("");
    setPassword("");
    setMessage("");
  };

  // ADD TASK
  const addTask = async (newTask) => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newTask)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add task");
      }

      setTasks((previousTasks) => [
        data,
        ...previousTasks
      ]);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // COMPLETE OR UNDO TASK
  const toggleTask = async (id) => {
    try {
      const task = tasks.find((item) => item._id === id);

      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          completed: !task.completed
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update task");
      }

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item._id === id ? data : item
        )
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  // CLEAR ALL TASKS
  const clearAllTasks = async () => {
    try {
      await Promise.all(
        tasks.map(async (task) => {
          const response = await fetch(
            `${API_URL}/tasks/${task._id}`,
            {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

          if (!response.ok) {
            throw new Error("Failed to clear all tasks");
          }
        })
      );

      setTasks([]);
    } catch (error) {
      setMessage(error.message);
      await fetchTasks(token);
    }
  };

  // LOGIN / REGISTER SCREEN
  if (!token) {
    return (
      <div className="app">
        <h1>Task Buddy</h1>

        <p className="subtitle">
          Organize your tasks and achieve your goals!
        </p>

        <h2>
          {mode === "login" ? "Welcome Back!" : "Create Account"}
        </h2>

        <form
          className="task-form"
          onSubmit={
            mode === "login"
              ? handleLogin
              : handleRegister
          }
          style={{ flexDirection: "column" }}
        >
          {mode === "register" && (
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Login"
                : "Register"}
          </button>
        </form>

        {message && <p>{message}</p>}

        <p>
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}
        </p>

        <button
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setMessage("");
          }}
        >
          {mode === "login"
            ? "Create Account"
            : "Login Instead"}
        </button>
      </div>
    );
  }

  // MAIN TASK DASHBOARD
  return (
    <div className="app">
      <h1>Task Buddy</h1>

      <p className="subtitle">
        Welcome, {user?.name || "User"}!
      </p>

      <button onClick={handleLogout}>
        Logout
      </button>

      {message && <p>{message}</p>}

      <ProgressTracker tasks={tasks} />

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />

      {tasks.length > 0 && (
        <button
          className="clear-button"
          onClick={clearAllTasks}
        >
          Clear All Tasks
        </button>
      )}
    </div>
  );
}

export default App;
