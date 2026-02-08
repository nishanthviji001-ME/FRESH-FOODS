import React, { useState } from "react";
import { useProductContext } from "./ProductContext";

import frt from "./assets/fruits.jpg";
import vege from "./assets/vege.jpg";
import dry from "./assets/dai.jpg";
import met from "./assets/meat.jpg";
import beve from "./assets/beve.jpg";
import gro from "./assets/gro.jpg";
import "./CategoryPage.css"; // ✅ Import the new purple theme styles

const CategoryPage = () => {
  const { CATEGORIES, addToCart } = useProductContext();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const CATEGORY_IMAGES = {
    fruits: frt,
    vegetables: vege,
    dairy: dry,
    meat: met,
    beverages: beve,
    groceries: gro,
  };

  return (
    <div className="category-page vh-100 vw-100 overflow-auto">
      <div className="container py-5">
        <h1 className="text-center fw-bold text-purple mb-3">
         Category
        </h1>

        {/* ===== CATEGORY CARDS ===== */}
        {!selectedCategory && (
         <div className="row g-4 mb-5 justify-content-center">
  {Object.keys(CATEGORIES).map((key) => (
    <div key={key} className="col-lg-2 col-md-3 col-sm-6 col-6">
      <div
        className="card category-card text-center border-0 shadow-sm h-100"
        onClick={() => setSelectedCategory(key)}
      >
        <img
          src={
            CATEGORIES[key].img ||
            CATEGORY_IMAGES[key] ||
            "https://placehold.co/300x200"
          }
          alt={CATEGORIES[key].name}
          className="card-img-top"
        />
        <div className="card-body p-2">
          <h6 className="fw-bold text-purple mb-0">
            {CATEGORIES[key].name}
          </h6>
        </div>
      </div>
    </div>
  ))}
</div>

        )}

        {/* ===== PRODUCTS OF SELECTED CATEGORY ===== */}
        {selectedCategory && (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="fw-bold text-dark mb-0">
                {CATEGORIES[selectedCategory].name}
              </h3>
              <button
                className="btn btn-outline-purple"
                onClick={() => setSelectedCategory(null)}
              >
                ← Back to Categories
              </button>
            </div>

            <div className="row g-4">
              {CATEGORIES[selectedCategory].data.map((product) => (
                <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
                  <div className="card product-card shadow-sm border-0 h-100">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="card-img-top"
                    />
                    <div className="card-body text-center">
                      <h6 className="fw-bold text-dark">{product.name}</h6>
                      <p className="text-muted small">{product.details}</p>
                      <p className="fw-bold text-purple">
                        ${product.price.toFixed(2)}
                      </p>
                      <button
                        className="btn btn-purple w-100"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
