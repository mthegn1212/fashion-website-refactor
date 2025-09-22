import express from "express";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.route.js";
import brandRoutes from "./routes/brand.route.js";
import categoryRoutes from "./routes/category.route.js";
import productRoutes from "./routes/product.route.js";
import reviewRoutes from "./routes/review.route.js";
import tagRoutes from "./routes/tag.route.js";
import variantRoutes from "./routes/variant.route.js";

import errorHandler from "./middlewares/errorHandler.middleware.js";

dotenv.config();
const app = express();

app.use(express.json());

// root route
app.get("/", (req, res) => {
  res.json({ service: "api_gateway", status: "ok" });
});

// health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// register routes
app.use("/auth", authRoutes);
app.use("/brands", brandRoutes);
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/reviews", reviewRoutes);
app.use("/tags", tagRoutes);
app.use("/variants", variantRoutes);

// error handler
app.use(errorHandler);

export default app;