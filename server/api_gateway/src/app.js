import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import errorHandler from "./middleware/errorHandler.middleware.js";

import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";


const app = express();
app.use(cors());
app.use(bodyParser.json());

// Gateway routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes)

// test root
app.get("/", (req, res) => {
  res.send("🚀 API Gateway is running with auth + user service");
});

// error handler
app.use(errorHandler);

export default app;
