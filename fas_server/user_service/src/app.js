import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import addressRoutes from "./routes/address.route.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";
import morgan from "morgan";

dotenv.config();
const app = express();

app.use(express.json());
app.use(morgan("dev"));

// root test
app.get("/", (req, res) => {
  res.json({ service: "user_service", status: "ok" });
});

// mount routes
// app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
// app.use("/api/users/address", addressRoutes);
// app.use("/api/users/cart", addressRoutes);
// app.use("/api/amind/users", userRoutes);

// global error handler
app.use(errorHandler);

export default app;
