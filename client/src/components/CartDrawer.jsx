import React from "react";
import { useCart } from "../context/CartContext.jsx";
import "./CartDrawer.css";

export default function CartDrawer({ onCheckout }) {
  const {
    cartItems,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="drawer-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Your cart</h3>
          <button className="drawer-close" onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="drawer-empty">Your cart is empty.</p>
        ) : (
          <>
            <div className="drawer-items">
              {cartItems.map((item) => (
                <div className="drawer-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="drawer-item-info">
                    <p className="drawer-item-name">{item.name}</p>
                    <p className="drawer-item-price">₹{item.price.toLocaleString("en-IN")}</p>

                    <div className="drawer-item-controls">
                      <button onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity">
                        +
                      </button>
                      <button
                        className="drawer-item-remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="drawer-item-subtotal">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Total</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>
              <button className="drawer-checkout-btn" onClick={onCheckout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
