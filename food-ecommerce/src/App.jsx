import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { ProductProvider } from "./ProductContext";
import LandingPage from "./LandingPage";
import Category from "./Category";
import SearchPage from "./SearchPage";
import CartPage from "./Cart";
import icon from './assets/1.jpg';

function App() {
  const [page, setPage] = useState("home");

  const primaryColor = "#6f42c1"; // deep purple
  const hoverColor = "#5a32a3";   // darker purple for hover
  const navItems = ["home", "categories", "search", "cart"];

  return (
    <ProductProvider>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <img src={icon} alt="Logo" height="50" width="80" />

          {/* Mobile toggler */}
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

          {/* Collapsible links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {navItems.map((p) => (
                  <a
                    href="#!"
                    onClick={() => setPage(p)}
                    className={`nav-link mx-1 text-center`}
                    style={{
                      backgroundColor: page === p ? primaryColor : "transparent",
                      border: `1px solid ${primaryColor}`,
                      borderRadius: "0.5rem",
                      color: page === p ? "white" : "black",
                      transition: "0.3s",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = hoverColor;
                      e.target.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor =
                        page === p ? primaryColor : "transparent";
                      e.target.style.color = page === p ? "white" : "black";
                    }}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </a>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="pt-4 w-50">
        {page === "home" && <LandingPage setCurrentPage={setPage} />}
        {page === "categories" && <Category setCurrentPage={setPage} />}
        {page === "search" && <SearchPage />}
        {page === "cart" && <CartPage />}
      </main>
    </ProductProvider>
  );
}

export default App;
