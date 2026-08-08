import React from "react";
import "./OrderConfirmation.css";

export default function OrderConfirmation({ order, onContinueShopping }) {
  if (!order) return null;

  return (
    <section className="confirmation">
      <div className="confirmation-card">
        <div className="confirmation-emoji">🎉</div>
        <h2>Order Placed Successfully!</h2>
        <p className="confirmation-order-id">Order ID: #{order.orderId}</p>
        <p className="confirmation-payment">Payment: Successful</p>

        <div className="confirmation-items">
          {order.items.map((item) => (
            <div className="confirmation-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.subtotal.toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>

        <div className="confirmation-total">
          <span>Total</span>
          <span>₹{order.total.toLocaleString("en-IN")}</span>
        </div>

        <p className="confirmation-thanks">Thank you for shopping with us!</p>

        <button className="confirmation-btn" onClick={onContinueShopping}>
          Continue shopping
        </button>
      </div>
    </section>
  );
}
