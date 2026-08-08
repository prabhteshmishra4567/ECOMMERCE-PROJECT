// Temporary in-memory order store. Replace with a real DB before going to production —
// data here is lost every time the server restarts.

const orders = [];

let nextOrderNumber = 1;

function generateOrderId() {
  const id = `ORD-${String(nextOrderNumber).padStart(5, "0")}`;
  nextOrderNumber += 1;
  return id;
}

module.exports = { orders, generateOrderId };
