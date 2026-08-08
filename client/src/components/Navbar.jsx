import React from "react";
import { useCart } from "../context/CartContext.jsx";
import "./Navbar.css";

export default function Navbar({ searchTerm, onSearchChange, onLogoClick }) {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={onLogoClick}>
          NOVA
        </button>

        <nav className="navbar-links">
          <a href="#shop">Shop</a>
          <a href="#new">New In</a>
          <a href="#about">About</a>
        </nav>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <button
          className="navbar-cart"
          onClick={() => setIsCartOpen(true)}
          aria-label="Open cart"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {cartCount > 0 && <span className="navbar-cart-count">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
