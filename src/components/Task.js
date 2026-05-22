import React from "react";

const Task = ({ task, toggleTask, deleteTask }) => {
    return (
        <li className="list-group-item d-flex justify-content-between align-items-center bg-dark text-pink">
            <div>
                <input

                    type="checkbox"
                    className="form-check-input me-2"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                />
                <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.title}
        </span>
            </div>
            <button className="btn btn-outline-danger btn-sm" onClick={() => deleteTask(task.id)}>
                Видалити
            </button>
        </li>
    );
};

export default Task;
