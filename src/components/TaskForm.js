import React, { useState } from "react";

const TaskForm = ({ addTask }) => {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim() === "") return;
        addTask(title);
        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit} className="d-flex justify-content-center mb-3">
            <input
                type="text"
                className="form-control w-50"
                placeholder="Нова задача..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button type="submit" className="btn btn-outline-pink ms-2">
                Додати
            </button>
        </form>
    );
};

export default TaskForm;
