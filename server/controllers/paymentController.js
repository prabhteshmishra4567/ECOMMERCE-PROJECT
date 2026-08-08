const crypto = require("crypto");
const razorpay = require("../config/razorpay");
const products = require("../data/products");

// STEP 1 of the payment flow: the frontend sends the cart, we calculate the
// total ourselves (never trust a total sent from the browser), then ask
// Razorpay to create an order and hand back its order id.
async function createOrder(req, res) {
  try {
    const { items } = req.body; // [{ id, quantity }, ...]

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalInRupees = 0;
    for (const item of items) {
      const product = products.find((p) => p.id === item.id);
      if (!product) {
        return res.status(400).json({ message: `Invalid product id: ${item.id}` });
      }
      if (!item.quantity || item.quantity < 1) {
        return res.status(400).json({ message: `Invalid quantity for product ${item.id}` });
      }
      totalInRupees += product.price * item.quantity;
    }

    const amountInPaise = Math.round(totalInRupees * 100); // Razorpay expects paise

    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    res.status(200).json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID, // safe to expose - this is the PUBLIC key id
    });
  } catch (err) {
    console.error("[createOrder] error:", err);
    res.status(500).json({ message: "Could not create payment order" });
  }
}

// STEP 2 of the payment flow: after Razorpay's checkout popup finishes, the
// frontend sends us back the ids + signature it received. We recompute the
// signature ourselves with our SECRET key and compare - only the backend can
// do this safely, which is why we never trust the frontend's "payment succeeded".
function verifyPayment(req, res) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Missing payment verification fields" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const isValid = expectedSignature === razorpay_signature;

    if (!isValid) {
      return res.status(400).json({ verified: false, message: "Payment verification failed" });
    }

    res.status(200).json({ verified: true });
  } catch (err) {
    console.error("[verifyPayment] error:", err);
    res.status(500).json({ message: "Could not verify payment" });
  }
}

module.exports = { createOrder, verifyPayment };
