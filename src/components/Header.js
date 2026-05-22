import React from "react";

const Header = ({ setPage, page }) => (
    <nav className="navbar navbar-dark bg-dark px-4">
        <h1 className="text-pink">Список задач</h1>
        <div>
            <button
                className={`btn mx-2 ${page === "home" ? "btn-pink-active" : "btn-outline-pink"}`}
                onClick={() => setPage("home")}
            >
                Головна
            </button>
            <button
                className={`btn mx-2 ${page === "profile" ? "btn-pink-active" : "btn-outline-pink"}`}
                onClick={() => setPage("profile")}
            >
                Профіль
            </button>
        </div>
    </nav>
);

export default Header;
