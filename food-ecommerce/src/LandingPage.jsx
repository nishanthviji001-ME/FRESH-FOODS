import React from "react";
import OfferCarousel from "./carousel";
import facebook from "./assets/facebook.png";
import instagram from "./assets/instagram.jpg";
import x from "./assets/x.png";
import "./Landingpage.css"; // ✅ Import updated styles

const LandingPage = ({ setCurrentPage }) => {
  return (
    <div className="landing-page vw-100 vh-100 overflow-auto">
      {/* ===== HERO SECTION ===== */}
      <section
        className="hero-section d-flex flex-column justify-content-center align-items-center text-center position-relative text-light"
        style={{
          background:
            "linear-gradient(rgba(70, 0, 90, 0.65), rgba(70, 0, 90, 0.65)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat",
          minHeight: "300px",
        }}
      >
        <div className="container px-4">
          <h1 className="display-3 fw-bold mb-3 text-white">
            Fresh, Organic & Local 🍇
          </h1>
          <p className="lead mb-4 text-white-50">
            Bringing nature’s best to your doorstep — fresh, fast, and eco-friendly.
          </p>
          <button
            className="btn btn-lg btn-light px-5 py-3 fw-bold rounded-pill shadow-sm hover-grow"
            onClick={() => setCurrentPage("search")}
          >
            Start Shopping
          </button>
        </div>

        <div className="position-absolute bottom-0 w-100 text-center pb-3">
          <i
            className="bi bi-chevron-double-down text-white-50 fs-4"
            style={{ cursor: "pointer" }}
            onClick={() =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }
          ></i>
        </div>
      </section>

      {/* ===== OFFERS SECTION ===== */}
      <section className="offers-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold text-purple mb-4">
            💜 Latest Offers
          </h2>
          <OfferCarousel />
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="why-choose py-5" style={{ backgroundColor: "#f5f0fa" }}>
        <div className="container text-center">
          <h2 className="fw-bold text-purple mb-5">Why Choose FreshFoods?</h2>
          <div className="row g-4">
            {[
              {
                icon: "bi-truck",
                title: "Swift Delivery",
                text: "Groceries delivered in 2 hours — fresh, quick, and reliable.",
              },
              {
                icon: "bi-bag-heart",
                title: "Quality Assured",
                text: "Organic, handpicked produce from trusted local farms.",
              },
              {
                icon: "bi-cash-coin",
                title: "Best Prices",
                text: "Exclusive discounts and seasonal offers all year long.",
              },
            ].map((item, idx) => (
              <div key={idx} className="col-md-4">
                <div className="card border-0 shadow-sm h-100 p-4 hover-lift">
                  <i className={`bi ${item.icon} fs-1 text-purple mb-3`}></i>
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="text-muted mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-dark text-white text-center py-4">
        <div className="container">
          <p className="mb-3">
            © 2025 <strong>FreshFoods</strong> — Eat Fresh
          </p>
          <div>
            <a href="#" className="me-3" title="Facebook">
              <img src={facebook} alt="Facebook" className="social-icon" />
            </a>
            <a href="#" className="me-3" title="Instagram">
              <img src={instagram} alt="Instagram" className="social-icon" />
            </a>
            <a href="#" title="X">
              <img src={x} alt="X (Twitter)" className="social-icon" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
