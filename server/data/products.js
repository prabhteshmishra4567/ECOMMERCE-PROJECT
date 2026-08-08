// Temporary in-memory "database". Swap this for a real DB later (e.g. MongoDB/Postgres)
// without changing the route/controller code, since they only talk to this module.

const products = [
  {
    id: 1,
    name: "Aero Wireless Headphones",
    price: 2999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Over-ear wireless headphones with active noise cancellation and 30-hour battery life.",
  },
  {
    id: 2,
    name: "Pulse Smartwatch",
    price: 4499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Fitness smartwatch with heart-rate tracking, GPS, and a 7-day battery.",
  },
  {
    id: 3,
    name: "Classic Denim Jacket",
    price: 2199,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600",
    description: "Unisex washed denim jacket, relaxed fit, built for everyday wear.",
  },
  {
    id: 4,
    name: "Oversized Graphic Tee",
    price: 799,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    description: "100% cotton oversized tee with a minimal front print.",
  },
  {
    id: 5,
    name: "Leather Crossbody Bag",
    price: 1899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
    description: "Compact genuine-leather crossbody bag with adjustable strap.",
  },
  {
    id: 6,
    name: "Aviator Sunglasses",
    price: 999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    description: "UV-protected metal-frame aviators with polarized lenses.",
  },
  {
    id: 7,
    name: "Portable Bluetooth Speaker",
    price: 1599,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Compact waterproof speaker with 12-hour playback and deep bass.",
  },
  {
    id: 8,
    name: "Canvas Sneakers",
    price: 1699,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600",
    description: "Everyday low-top canvas sneakers with a cushioned sole.",
  },
];

module.exports = products;
