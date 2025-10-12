import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import errorHandler from "./middleware/errorHandler.middleware.js";
import dotenv from "dotenv";

import userRoutes from "./routes/user.route.js";
import productRoutes from "./routes/product.route.js";
import authRoutes from "./routes/auth.route.js";
import morgan from "morgan";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use(morgan("dev"));

// Gateway routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

// test root
app.get("/", (req, res) => {
  res.send(" API Gateway is running");
});

app.use(errorHandler);

export default app;
