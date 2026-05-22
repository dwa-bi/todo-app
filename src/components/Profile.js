import React, { useState } from "react";

const Profile = () => {
    const [nickname, setNickname] = useState("Діана");
    const [newName, setNewName] = useState("");

    const handleChange = () => {
        if (newName.trim() !== "") {
            setNickname(newName);
            setNewName("");
        }
    };

    return (
        <div className="text-center">
            <img
                src="/default-avatar.png"
                alt="avatar"
                className="rounded-circle mb-3"
                width="120"
                height="120"
            />
            <h2 className="text-pink">{nickname}</h2>
            <input
                type="text"
                className="form-control w-50 mx-auto mt-2"
                placeholder="Змінити нікнейм"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
            />
            <button className="btn btn-outline-pink mt-2" onClick={handleChange}>
                Зберегти
            </button>
        </div>
    );
};

export default Profile;
