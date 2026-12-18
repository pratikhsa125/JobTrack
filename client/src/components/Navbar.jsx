
import React from "react";

const Navbar = ({ onAddClick }) => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <h2>JobTrack</h2>
                <span>Manage your career journey</span>
            </div>

            <div className="navbar-links">
                <a href="#dashboard">Dashboard</a>
                <a href="#applications">Applications</a>

                <button onClick={onAddClick}>
                    + Add Application
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
