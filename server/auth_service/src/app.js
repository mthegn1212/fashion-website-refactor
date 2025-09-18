import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";
dotenv.config();
const app = express();

app.use(express.json());

// route
app.get("/", (req, res) => {
  res.json({ service: "auth_service", status: "ok" });
});

// health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// auth routes
app.use("/auth", authRoutes);

app.use(errorHandler);
export default app;