import React from "react";
import { useProductContext } from "../context/ProductContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useProductContext();

  return (
    <div className="card h-100 text-center shadow-sm p-2" style={{ maxWidth: "180px", margin: "auto" }}>
      <img
        src={product.img}
        className="card-img-top img-fluid mx-auto"
        alt={product.name}
        style={{ height: "100px", width: "100px", objectFit: "contain" }}
      />
      <div className="card-body p-2">
        <h6 className="card-title text-truncate mb-1">{product.name}</h6>
        <p className="card-text text-muted small mb-2 text-truncate">
          {product.details}
        </p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold text-success small">
            ${product.price.toFixed(2)}
          </span>
          <button
            className="btn btn-sm btn-success px-2 py-1"
            onClick={() => addToCart(product)}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
