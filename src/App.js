import React, { useState } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Profile from "./components/Profile";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

const App = () => {
  const [page, setPage] = useState("home");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTask = (title) => {
    const newTask = { id: Date.now(), title, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
        tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
        )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  return (
      <div>
        <Header setPage={setPage} page={page} />
        <div className="container mt-4">
          {page === "home" && (
              <>
                <h1 className="text-pink text-center">Список задач</h1>
                <TaskForm addTask={addTask} />
                <div className="btn-group my-3">
                  <button className="btn btn-outline-pink" onClick={() => setFilter("all")}>
                    Всі
                  </button>
                  <button className="btn btn-outline-pink" onClick={() => setFilter("completed")}>
                    Виконані
                  </button>
                  <button className="btn btn-outline-pink" onClick={() => setFilter("active")}>
                    Не виконані
                  </button>
                </div>
                <TaskList tasks={filteredTasks} toggleTask={toggleTask} deleteTask={deleteTask} />
              </>
          )}
          {page === "profile" && <Profile />}
        </div>
      </div>
  );
};

export default App;
