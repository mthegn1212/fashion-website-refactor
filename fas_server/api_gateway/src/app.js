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
import uploadRoutes from "./routes/upload.route.js";
<<<<<<< HEAD
import cartRoutes from "./routes/cart.route.js";
=======
import notificationRoutes from "./routes/notification.route.js";
>>>>>>> 28adca9e5f189fb3be86e90ba6665a8ff21d77eb
import morgan from "morgan";

dotenv.config();
const app = express();
app.use(cors());

// const jsonParser = bodyParser.json();
// app.use((req, res, next) => {
//   const ct = req.headers["content-type"] || "";
//   if (ct.startsWith("multipart/form-data")) {
//     return next();
//   }
//   return jsonParser(req, res, next);
// });

app.use(morgan("dev"));
app.use(express.json());

app.use("/api/uploads", uploadRoutes);
// Gateway routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/variants", vatiantRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/notifications", notificationRoutes);
// test root
app.get("/", (req, res) => {
  res.send(" API Gateway is running");
});

app.use(errorHandler);

export default app;
