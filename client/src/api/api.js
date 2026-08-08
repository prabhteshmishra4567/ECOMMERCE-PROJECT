const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (err) {
    // Network error - backend probably isn't running
    throw new Error("Could not reach the server. Please check your connection and try again.");
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // no JSON body, that's fine for some responses
  }

  if (!response.ok) {
    throw new Error(data?.message || "Something went wrong. Please try again.");
  }

  return data;
}

export function fetchProducts() {
  return request("/products");
}

export function createRazorpayOrder(items) {
  return request("/payment/create-order", {
    method: "POST",
    body: JSON.stringify({ items }),
  });
}

export function verifyPayment(payload) {
  return request("/payment/verify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function confirmOrder(payload) {
  return request("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
