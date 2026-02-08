// Navbar.jsx
import React from "react";
import icon from "./assets/1.jpg";

const Navbar = ({ page, setPage }) => {
  const navItems = ["home", "categories", "search", "cart"];

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <img src={icon} alt="Logo" height="50" width="80" />

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {navItems.map((p) => (
              <li className="nav-item" key={p}>
                <button
                  className="btn me-2 my-1"
                  style={{
                    backgroundColor: page === p ? "#6f42c1" : "transparent",
                    border: `1px solid #6f42c1`,
                    borderRadius: "0.5rem",
                    color: page === p ? "white" : "black",
                    transition: "0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#5a32a3";
                    e.target.style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor =
                      page === p ? "#6f42c1" : "transparent";
                    e.target.style.color = page === p ? "white" : "black";
                  }}
                  onClick={() => setPage(p)}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
