import express from "express";
import notificationController from "../controllers/notification.controller.js";
import validate from "../../../notification_service+S/src/middlewares/validate.middleware.js";
import {
  sendOrderOTPSchema,
  sendForgotPasswordOTPSchema,
  verifyOTPSchema,
} from "../../../notification_service+S/src/schemas/notification.schema.js";

const router = express.Router();

// =============================================
// PUBLIC APIs - Called from API Gateway
// =============================================

// Send Order OTP (called from Order Service via Gateway)
router.post(
  "/send-order-otp",
  validate(sendOrderOTPSchema),
  notificationController.sendOrderOTP
);

// Send Forgot Password OTP (called from Auth Service via Gateway)
router.post(
  "/send-forgot-password-otp",
  validate(sendForgotPasswordOTPSchema),
  notificationController.sendForgotPasswordOTP
);

// Verify OTP (called from any service via Gateway)
router.post(
  "/verify-otp",
  validate(verifyOTPSchema),
  notificationController.verifyOTP
);

// =============================================
// INTERNAL APIs - For management
// =============================================

// Get user notifications
router.get("/user/:userId", notificationController.getUserNotifications);

// Get notification by ID
router.get("/:id", notificationController.getById);

// Resend notification
router.post("/:id/resend", notificationController.resend);

export default router;