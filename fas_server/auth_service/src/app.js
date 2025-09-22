import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";

import morgan from "morgan";

dotenv.config();
const app = express();

app.use(express.json());
app.use(morgan("dev"));

// route
app.get("/", (req, res) => {
  res.json({ service: "auth_service", status: "ok" });
});

// auth routes
app.use("/api/auth", authRoutes);

app.use(errorHandler);
export default app;
