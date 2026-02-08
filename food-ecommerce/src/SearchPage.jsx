import React, { useState } from "react";
import { useProductContext } from "./ProductContext";
import "./SearchPage.css"; // ✅ Import custom purple styles

const SearchPage = () => {
  const { CATEGORIES, addToCart } = useProductContext();
  const [query, setQuery] = useState("");

  const allProducts = Object.keys(CATEGORIES).flatMap(
    (key) => CATEGORIES[key].data
  );

  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-page vh-100 vw-100 overflow-auto">
      <div className="container py-5">
        <h1 className="text-center fw-bold text-purple mb-2">
          Search Here
        </h1>

        {/* Search Input */}
        <div className="mb-5 text-center">
          <input
            type="text"
            className="form-control search-input mx-auto"
            placeholder="Type to search for products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Empty Result Message */}
        {query && filteredProducts.length === 0 && (
          <p className="text-center text-muted fs-5 mt-5">
            No products found for "<strong>{query}</strong>"
          </p>
        )}

        {/* Product Cards */}
<div className="row g-4">
  {filteredProducts.map((product) => (
    <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 col-6">
      <div className="card product-card shadow-sm border-0 h-100">
        <img
          src={product.img}
          alt={product.name}
          className="card-img-top"
        />
        <div className="card-body text-center">
          <h6 className="fw-bold">{product.name}</h6>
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
    </div>
  );
};

export default SearchPage;
