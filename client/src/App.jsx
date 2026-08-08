import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ProductShowcase from "./components/ProductShowcase.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Checkout from "./components/Checkout.jsx";
import OrderConfirmation from "./components/OrderConfirmation.jsx";
import { useCart } from "./context/CartContext.jsx";
import { fetchProducts } from "./api/api.js";

export default function App() {
  const [view, setView] = useState("shop"); // shop | checkout | confirmation
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const { setIsCartOpen } = useCart();

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function goToCheckout() {
    setIsCartOpen(false);
    setView("checkout");
  }

  function handleOrderConfirmed(order) {
    setConfirmedOrder(order);
    setView("confirmation");
  }

  function backToShop() {
    setView("shop");
  }

  return (
    <div className="app">
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLogoClick={backToShop}
      />

      {view === "shop" && (
        <>
          <Hero />
          <ProductShowcase
            products={products}
            searchTerm={searchTerm}
            loading={loading}
            error={error}
          />
        </>
      )}

      {view === "checkout" && (
        <Checkout onOrderConfirmed={handleOrderConfirmed} onBack={backToShop} />
      )}

      {view === "confirmation" && (
        <OrderConfirmation order={confirmedOrder} onContinueShopping={backToShop} />
      )}

      <CartDrawer onCheckout={goToCheckout} />
    </div>
  );
}
