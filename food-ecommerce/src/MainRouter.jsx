import React, { useState } from "react";
import { Home, ShoppingCart, Store } from "lucide-react";
import { useMbContext } from "./ProductContext";
import LandingPage from "./LandingPage";
import CategoriesAndShopPage from "./CategoriesPage";
import CartPage from "./Cart";

const MainRouter = () => {
  const { totalItemsInCart } = useMbContext();
  const [activeCategory, setActiveCategory] = useState("produce");
  const [currentPage, setCurrentPage] = useState("home"); // 👈 Default to Landing Page

  return (
    <div className="d-flex flex-column vh-100 vw-100 overflow-hidden">
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top w-100">
        <div className="container-fluid px-4">
          <a
            className="navbar-brand fw-bold d-flex align-items-center"
            href="#"
            onClick={() => setCurrentPage("home")}
          >
            <Home className="text-success me-2" /> Fresh Foods
          </a>
          <div className="ms-auto d-flex gap-2">
            <button
              className={`btn ${
                currentPage === "home" ? "btn-success" : "btn-outline-success"
              }`}
              onClick={() => setCurrentPage("home")}
            >
              Home
            </button>
            <button
              className={`btn ${
                currentPage === "shop" ? "btn-success" : "btn-outline-success"
              }`}
              onClick={() => setCurrentPage("shop")}
            >
              <Store size={16} className="me-1" /> Shop
            </button>
            <button
              className={`btn position-relative ${
                currentPage === "cart" ? "btn-success" : "btn-outline-success"
              }`}
              onClick={() => setCurrentPage("cart")}
            >
              <ShoppingCart size={16} className="me-1" /> Cart
              {totalItemsInCart > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {totalItemsInCart}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div className="flex-grow-1 d-flex overflow-hidden bg-light">
        {currentPage === "home" && <LandingPage setCurrentPage={setCurrentPage} />}
        {currentPage === "shop" && (
          <ShopPage
            activeCategory={activeShopPage}
            setActiveCategory={setActiveCategory}
          />
        )}
        {currentPage === "categories" && (
          <CartPage setCurrentPage={setCurrentPage} />
        )}
         {currentPage === "cart" && (
          <CartPage setCurrentPage={setCurrentPage} />
        )}
      </div>
    </div>
  );
};

export default MainRouter;
