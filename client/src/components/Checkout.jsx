import React, { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { validateCustomerDetails } from "../utils/validation.js";
import { createRazorpayOrder, verifyPayment, confirmOrder } from "../api/api.js";
import "./Checkout.css";

const EMPTY_FORM = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

// Loads the Razorpay checkout.js script once, and re-uses it if already present.
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Checkout({ onOrderConfirmed, onBack }) {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [status, setStatus] = useState("idle"); // idle | processing | error
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handlePayNow(e) {
    e.preventDefault();
    setStatusMessage("");

    const validationErrors = validateCustomerDetails(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return; // do not proceed to payment with invalid details
    }

    if (cartItems.length === 0) {
      setStatusMessage("Your cart is empty.");
      return;
    }

    setStatus("processing");

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Could not load the payment gateway. Check your internet connection.");
      }

      const items = cartItems.map((item) => ({ id: item.id, quantity: item.quantity }));

      // 1. Ask our backend to create a Razorpay order (backend calculates the real total)
      const order = await createRazorpayOrder(items);

      // 2. Open Razorpay's checkout popup
      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "NOVA",
        description: "Order payment",
        order_id: order.orderId,
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#0d0d0d" },
        handler: async function (response) {
          try {
            // 3. Verify the payment signature on the backend - never trust the frontend alone
            const verification = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (!verification.verified) {
              setStatus("error");
              setStatusMessage("Payment verification failed. If money was deducted, it will be refunded automatically.");
              return;
            }

            // 4. Only now do we create the confirmed order record
            const confirmedOrder = await confirmOrder({
              customer: form,
              items,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            clearCart();
            setStatus("idle");
            onOrderConfirmed(confirmedOrder);
          } catch (err) {
            setStatus("error");
            setStatusMessage(err.message);
          }
        },
        modal: {
          ondismiss: function () {
            setStatus("idle");
            setStatusMessage("Payment was cancelled.");
          },
        },
      });

      razorpay.on("payment.failed", function () {
        setStatus("error");
        setStatusMessage("Payment failed. Please try again.");
      });

      razorpay.open();
    } catch (err) {
      setStatus("error");
      setStatusMessage(err.message);
    }
  }

  return (
    <section className="checkout">
      <button className="checkout-back" onClick={onBack}>
        ← Back to shop
      </button>

      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handlePayNow} noValidate>
          <h2>Delivery details</h2>

          <div className="checkout-field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              autoComplete="name"
            />
            {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
          </div>

          <div className="checkout-row">
            <div className="checkout-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                autoComplete="email"
              />
              {errors.email && <span className="checkout-error">{errors.email}</span>}
            </div>

            <div className="checkout-field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                autoComplete="tel"
              />
              {errors.phone && <span className="checkout-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="checkout-field">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              name="address"
              type="text"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              autoComplete="street-address"
            />
            {errors.address && <span className="checkout-error">{errors.address}</span>}
          </div>

          <div className="checkout-row">
            <div className="checkout-field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                value={form.city}
                onChange={(e) => handleChange("city", e.target.value)}
                autoComplete="address-level2"
              />
              {errors.city && <span className="checkout-error">{errors.city}</span>}
            </div>

            <div className="checkout-field">
              <label htmlFor="state">State</label>
              <input
                id="state"
                name="state"
                type="text"
                value={form.state}
                onChange={(e) => handleChange("state", e.target.value)}
                autoComplete="address-level1"
              />
              {errors.state && <span className="checkout-error">{errors.state}</span>}
            </div>

            <div className="checkout-field">
              <label htmlFor="pincode">Pincode</label>
              <input
                id="pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                value={form.pincode}
                onChange={(e) => handleChange("pincode", e.target.value)}
                autoComplete="postal-code"
              />
              {errors.pincode && <span className="checkout-error">{errors.pincode}</span>}
            </div>
          </div>

          <h2>Payment method</h2>
          <div className="checkout-payment-options">
            <label className={`checkout-payment-option ${paymentMethod === "razorpay" ? "active" : ""}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="razorpay"
                checked={paymentMethod === "razorpay"}
                onChange={() => setPaymentMethod("razorpay")}
              />
              Card / UPI / Netbanking (Razorpay)
            </label>
          </div>

          {statusMessage && (
            <p className={`checkout-status ${status === "error" ? "checkout-status-error" : ""}`}>
              {statusMessage}
            </p>
          )}

          <button type="submit" className="checkout-pay-btn" disabled={status === "processing"}>
            {status === "processing" ? "Processing..." : `Pay ₹${cartTotal.toLocaleString("en-IN")}`}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Order summary</h2>
          {cartItems.map((item) => (
            <div className="checkout-summary-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
          <div className="checkout-summary-total">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
