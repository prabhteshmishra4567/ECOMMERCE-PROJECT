import React, { useMemo, useState } from "react";
import ProductCard from "./ProductCard.jsx";
import "./ProductShowcase.css";

export default function ProductShowcase({ products, searchTerm, loading, error }) {
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("none"); // none | low-high | high-low

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category));
    return ["All", ...unique];
  }, [products]);

  const visibleProducts = useMemo(() => {
    let list = [...products];

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(term));
    }

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }

    if (sortOrder === "low-high") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, searchTerm, category, sortOrder]);

  return (
    <section id="shop" className="showcase">
      <div className="showcase-header">
        <h2>Shop everything</h2>

        <div className="showcase-controls">
          <div className="showcase-categories">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`showcase-chip ${category === cat ? "active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            className="showcase-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort by price"
          >
            <option value="none">Sort: Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading && <p className="showcase-status">Loading products...</p>}
      {error && <p className="showcase-status showcase-error">{error}</p>}

      {!loading && !error && visibleProducts.length === 0 && (
        <p className="showcase-status">No products match your search.</p>
      )}

      {!loading && !error && visibleProducts.length > 0 && (
        <div className="showcase-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
