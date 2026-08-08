require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const productRoutes = require("./routes/products");
const paymentRoutes = require("./routes/payment");
const orderRoutes = require("./routes/orders");
const errorHandler = require("./middleware/errorHandler");

const app = express();

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",");
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
connectDB();

app.get("/", (req, res) => {
  res.send("E-Commerce Server is Running!");
});

app.use("/api/products", productRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/orders", orderRoutes);

// 404 for anything unmatched under /api
app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// must be registered last
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
