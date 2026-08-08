const crypto = require("crypto");
const products = require("../data/products");
const { orders, generateOrderId } = require("../data/orders");

// This should only be called AFTER /api/payment/verify has returned verified: true.
// We recompute the signature again here too, so this endpoint can never be used
// on its own to fabricate a "paid" order.
function createOrder(req, res) {
  const {
    customer,
    items,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  if (!customer || !items || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ message: "Missing required order fields" });
  }

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ message: "Payment signature invalid, order not created" });
  }

  let total = 0;
  const orderItems = items.map((item) => {
    const product = products.find((p) => p.id === item.id);
    const subtotal = product.price * item.quantity;
    total += subtotal;
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      subtotal,
    };
  });

  const order = {
    orderId: generateOrderId(),
    customer,
    items: orderItems,
    total,
    paymentId: razorpay_payment_id,
    razorpayOrderId: razorpay_order_id,
    paymentStatus: "PAID",
    orderStatus: "PROCESSING",
    createdAt: new Date().toISOString(),
  };

  orders.push(order);

  res.status(201).json(order);
}

function getOrderById(req, res) {
  const order = orders.find((o) => o.orderId === req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  res.status(200).json(order);
}

function getAllOrders(req, res) {
  res.status(200).json(orders);
}

module.exports = { createOrder, getOrderById, getAllOrders };
