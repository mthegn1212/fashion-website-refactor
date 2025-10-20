// src/routes/order.routes.js

import express from "express";
// import { OrderController } from "../controllers/order.controller.js";
import { validate } from "../middlewares/validation.middleware.js";
import { createOrderSchema } from "../schemas/order.schema.js";

const router = express.Router();

// Tất cả các route bên dưới đều được bảo vệ tại gateway
router.use(authMiddleware);

router
  .route("/")
  .post(validate(createOrderSchema), OrderController.createOrder);

router.route("/my-orders").get(OrderController.getMyOrders);

router.route("/:id").get(OrderController.getOrderById);

export default router;