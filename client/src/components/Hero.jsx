import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <p className="hero-eyebrow">New season drop</p>
        <h1 className="hero-title">
          Gear up for
          <br />
          whatever's next.
        </h1>
        <p className="hero-subtitle">
          Curated tech, fashion, and accessories — shipped fast, priced fair.
        </p>
        <a href="#shop" className="hero-cta">
          Shop the drop
        </a>
      </div>
    </section>
  );
}
