import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import errorHandler from "./middleware/errorHandler.middleware.js";
import dotenv from "dotenv";

import userRoutes from "./routes/user.route.js";
import productRoutes from "./routes/product.route.js";
import authRoutes from "./routes/auth.route.js";
import brandRoutes from "./routes/brand.route.js";
import categoryRoutes from "./routes/category.route.js";
import vatiantRoutes from "./routes/variant.route.js";
import morgan from "morgan";

dotenv.config();
const app = express();
app.use(cors());
// Only parse JSON for non-multipart requests. If a request is multipart/form-data
// (file uploads), we must NOT consume the request stream here so the proxy can
// forward the raw multipart body to downstream services.
const jsonParser = bodyParser.json();
app.use((req, res, next) => {
  const ct = req.headers["content-type"] || "";
  if (ct.startsWith("multipart/form-data")) {
    // skip JSON parsing so multipart requests remain untouched
    return next();
  }
  return jsonParser(req, res, next);
});

app.use(morgan("dev"));

// Gateway routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/variants", vatiantRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/categories", categoryRoutes);
// test root
app.get("/", (req, res) => {
  res.send(" API Gateway is running");
});

app.use(errorHandler);

export default app;
