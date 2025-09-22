import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import addressRoutes from "./routes/address.route.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";

dotenv.config();
const app = express();

app.use(express.json());

// root test
app.get("/", (req, res) => {
  res.json({ service: "user_service", status: "ok" });
});

// health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// mount routes
app.use("/users", authRoutes);
app.use("/users", addressRoutes);
app.use("/users", userRoutes);

// global error handler
app.use(errorHandler);

export default app;