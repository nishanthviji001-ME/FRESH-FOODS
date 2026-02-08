import React from "react";
import { useMbContext } from "./ProductContext";
import ProductCard from "./ProductCard";

const ProductList = ({ categoryKey }) => {
  const context = useMbContext();
  const categoryData = context[categoryKey];
  const categoryMeta = context.categories[categoryKey];

  if (!categoryData) {
    return (
      <div className="text-center text-muted py-5">No products found.</div>
    );
  }

  const Icon = categoryMeta.icon;

  return (
    <div>
      <h2 className="fw-bold mb-4 d-flex align-items-center">
        <Icon size={28} className="text-success me-2" />
        {categoryMeta.name}
      </h2>
      <div className="row g-4">
        {categoryData.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
