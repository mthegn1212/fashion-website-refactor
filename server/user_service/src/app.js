import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.route.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";
dotenv.config();
const app = express();

app.use(express.json());

// route
app.get("/", (req, res) => {
  res.json({ service: "user_service", status: "ok" });
});

// health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// user routes
app.use("/user", userRoutes);

app.use(errorHandler);
export default app;