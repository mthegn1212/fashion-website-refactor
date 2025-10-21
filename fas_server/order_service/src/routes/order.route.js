// src/routes/order.route.js
import express from "express";
import OrderController from "../controllers/order.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { createOrderSchema } from "../schemas/order.schema.js";

// Sửa ở đây: Import 2 hàm mới từ file auth.middleware.js
import {
  checkAccessToken,
  checkRole,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

// Sử dụng checkAccessToken cho TẤT CẢ các route bên dưới
// Mọi API trong file này đều yêu cầu đăng nhập
router.use(checkAccessToken);

// 1. Tạo đơn hàng (user nào cũng có thể tạo)
router
  .route("/")
  .post(validate(createOrderSchema), OrderController.createOrder);

// 2. Lấy đơn hàng của TÔI
router.route("/my-orders").get(OrderController.getMyOrders);

// 3. Lấy chi tiết đơn hàng
router.route("/:id").get(OrderController.getOrderById);

export default router;