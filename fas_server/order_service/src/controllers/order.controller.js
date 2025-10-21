// src/controllers/order.controller.js
import orderService from "../services/order.service.js";
import ApiResponse from "../utils/apiResponse.js";

const OrderController = {
  createOrder: async (req, res, next) => {
    try {
      const rawUser = req.user;
      const user = (typeof rawUser === "string" || typeof rawUser === "number")
        ? { id: String(rawUser), name: "" }
        : { id: rawUser?.id || rawUser?._id || rawUser?.userId, name: rawUser?.name || "" };
      const authHeader = req.headers.authorization;
      const order = await orderService.createOrder(
        req.body,
        user,
        authHeader
      );
      
      return res
        .status(201)
        .json(
          new ApiResponse({
            status: 201,
            data: order,
            message: "Order created successfully",
          })
        );
    } catch (error) {
      next(error);
    }
  },

  getMyOrders: async (req, res, next) => {
    try {
      const orders = await orderService.getOrdersByUserId(req.user.id);
      
      return res
        .status(200)
        .json(
          new ApiResponse({
            data: orders,
            message: "Orders retrieved successfully",
          })
        );
    } catch (error) {
      next(error);
    }
  },

  getOrderById: async (req, res, next) => {
    try {
      const order = await orderService.getOrderDetails(
        req.params.id,
        req.user
      );
      
      return res
        .status(200)
        .json(
          new ApiResponse({
            data: order,
            message: "Order retrieved successfully",
          })
        );
    } catch (error) {
      next(error);
    }
  },
};

export default OrderController;