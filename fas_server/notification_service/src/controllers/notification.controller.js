import notificationService from "../../../notification_service+S/src/services/notification.service.js";
import ApiResponse from "../utils/apiResponse.js";

const notificationController = {
  // Send Order OTP (called from order service via RabbitMQ)
  sendOrderOTP: async (req, res, next) => {
    try {
      const { userId, email, userName, orderTotal } = req.body;

      const result = await notificationService.sendOrderOTP(
        userId,
        email,
        userName,
        orderTotal
      );

      res.json(
        new ApiResponse({
          success: true,
          message: result.message,
          data: { notificationId: result.notificationId },
        })
      );
    } catch (error) {
      next(error);
    }
  },

  // Send Forgot Password OTP
  sendForgotPasswordOTP: async (req, res, next) => {
    try {
      const { userId, email, userName } = req.body;

      const result = await notificationService.sendForgotPasswordOTP(
        userId,
        email,
        userName
      );

      res.json(
        new ApiResponse({
          success: true,
          message: result.message,
          data: { notificationId: result.notificationId },
        })
      );
    } catch (error) {
      next(error);
    }
  },

  // Send Order Confirmation (called from order service via RabbitMQ)
  sendOrderConfirmation: async (req, res, next) => {
    try {
      const { order, user } = req.body;

      const result = await notificationService.sendOrderConfirmation(
        order,
        user
      );

      res.json(
        new ApiResponse({
          success: true,
          message: result.message,
          data: { notificationId: result.notificationId },
        })
      );
    } catch (error) {
      next(error);
    }
  },

  // Verify OTP
  verifyOTP: async (req, res, next) => {
    try {
      const { userId, otp, type } = req.body;

      const result = await notificationService.verifyOTP(userId, otp, type);

      res.json(
        new ApiResponse({
          success: true,
          message: result.message,
          data: { notificationId: result.notificationId },
        })
      );
    } catch (error) {
      next(error);
    }
  },

  // Get user notifications
  getUserNotifications: async (req, res, next) => {
    try {
      const { userId } = req.params;
      const { page, limit, type } = req.query;

      const result = await notificationService.getUserNotifications(
        userId,
        page,
        limit,
        type
      );

      res.json(
        new ApiResponse({
          success: true,
          data: result,
          message: "Notifications fetched successfully",
        })
      );
    } catch (error) {
      next(error);
    }
  },

  // Get notification by ID
  getById: async (req, res, next) => {
    try {
      const notification = await notificationService.getNotificationById(
        req.params.id
      );

      res.json(
        new ApiResponse({
          success: true,
          data: notification,
          message: "Notification fetched successfully",
        })
      );
    } catch (error) {
      next(error);
    }
  },

  // Resend notification
  resend: async (req, res, next) => {
    try {
      const result = await notificationService.resendNotification(
        req.params.id
      );

      res.json(
        new ApiResponse({
          success: true,
          message: result.message,
        })
      );
    } catch (error) {
      next(error);
    }
  },
};

export default notificationController;