// src/app.js
import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";

import orderRoutes from "./routes/order.route.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";

dotenv.config();
const app = express();

// --- Middlewares ---
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Routes ---

// Root route (health check)
app.get("/", (req, res) => {
  res.json({ service: "order_service", status: "ok" });
});

// API routes
app.use("/api/orders", orderRoutes);

app.use(errorHandler);

export default app;