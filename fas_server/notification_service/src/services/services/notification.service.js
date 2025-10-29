import Notification from "../models/notification.model.js";
import ApiError from "../../../notification_service/src/utils/apiError.js";
import nodemailer from "nodemailer";
import {
  generateOrderOTPEmail,
  generateForgotPasswordOTPEmail,
  generateOrderConfirmationEmail,
} from "../utils/emailTemplates.js";

// Email transporter configuration
const emailTransporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: process.env.EMAIL_PORT === "465",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const notificationService = {
  // Send Order OTP
  sendOrderOTP: async (userId, email, userName, orderTotal) => {
    try {
      const otp = generateOTP();
      const expiresAt = new Date(Date.now() + 3 * 60 * 1000); // 3 minutes

      const htmlContent = generateOrderOTPEmail(userName, otp, orderTotal);

      const notification = await Notification.create({
        userId,
        type: "order_otp",
        email,
        subject: "Order Verification Code - Fashion Store",
        content: htmlContent,
        otp,
        expiresAt,
        status: "pending",
        metadata: { userName, orderTotal },
      });

      // Send email
      await emailTransporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: email,
        subject: notification.subject,
        html: htmlContent,
      });

      notification.status = "sent";
      notification.sentAt = new Date();
      await notification.save();

      console.log(`✅ Order OTP sent to ${email}`);

      return {
        success: true,
        notificationId: notification._id,
        message: "OTP sent successfully",
      };
    } catch (error) {
      console.error("Error sending order OTP:", error);
      throw new ApiError(500, "Failed to send OTP", "Email Error");
    }
  },

  // Send Forgot Password OTP
  sendForgotPasswordOTP: async (userId, email, userName) => {
    try {
      const otp = generateOTP();
      const expiresAt = new Date(Date.now() + 2 * 60 * 1000); // 2 minutes

      const htmlContent = generateForgotPasswordOTPEmail(userName, otp);

      const notification = await Notification.create({
        userId,
        type: "forgot_password_otp",
        email,
        subject: "Password Reset Code - Fashion Store",
        content: htmlContent,
        otp,
        expiresAt,
        status: "pending",
        metadata: { userName },
      });

      // Send email
      await emailTransporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: email,
        subject: notification.subject,
        html: htmlContent,
      });

      notification.status = "sent";
      notification.sentAt = new Date();
      await notification.save();

      console.log(`✅ Forgot password OTP sent to ${email}`);

      return {
        success: true,
        notificationId: notification._id,
        message: "Password reset OTP sent successfully",
      };
    } catch (error) {
      console.error("Error sending forgot password OTP:", error);
      throw new ApiError(500, "Failed to send OTP", "Email Error");
    }
  },

  // Send Order Confirmation
  sendOrderConfirmation: async (orderData, userData) => {
    try {
      const htmlContent = generateOrderConfirmationEmail(orderData, userData);

      const notification = await Notification.create({
        userId: userData._id,
        type: "order_confirmation",
        email: userData.email,
        subject: `Order Confirmation #${orderData._id} - Fashion Store`,
        content: htmlContent,
        orderId: orderData._id,
        status: "pending",
        metadata: {
          orderId: orderData._id,
          totalPrice: orderData.totalPrice,
          userName: userData.name,
        },
      });

      // Send email
      await emailTransporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: userData.email,
        subject: notification.subject,
        html: htmlContent,
      });

      notification.status = "sent";
      notification.sentAt = new Date();
      await notification.save();

      console.log(`✅ Order confirmation sent to ${userData.email}`);

      return {
        success: true,
        notificationId: notification._id,
        message: "Order confirmation sent successfully",
      };
    } catch (error) {
      console.error("Error sending order confirmation:", error);
      throw new ApiError(
        500,
        "Failed to send order confirmation",
        "Email Error"
      );
    }
  },

  // Verify OTP
  verifyOTP: async (userId, otp, type) => {
    try {
      const notification = await Notification.findOne({
        userId,
        otp,
        type,
        status: "sent",
        expiresAt: { $gt: new Date() },
      }).sort({ createdAt: -1 });

      if (!notification) {
        throw new ApiError(400, "Invalid or expired OTP", "Verification Error");
      }

      return {
        success: true,
        message: "OTP verified successfully",
        notificationId: notification._id,
      };
    } catch (error) {
      if (error instanceof ApiError) throw error;
      console.error("Error verifying OTP:", error);
      throw new ApiError(500, "Failed to verify OTP", "Verification Error");
    }
  },

  // Get user notifications
  getUserNotifications: async (userId, page = 1, limit = 20, type) => {
    try {
      const filter = { userId };
      if (type) filter.type = type;

      const notifications = await Notification.find(filter)
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .select("-content"); // Don't return full HTML content

      const count = await Notification.countDocuments(filter);

      return {
        notifications,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count,
      };
    } catch (error) {
      console.error("Error getting user notifications:", error);
      throw new ApiError(
        500,
        "Failed to get notifications",
        "Database Error"
      );
    }
  },

  // Get notification by ID
  getNotificationById: async (id) => {
    try {
      const notification = await Notification.findById(id);
      if (!notification) {
        throw new ApiError(404, "Notification not found", "Not Found");
      }
      return notification;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      console.error("Error getting notification:", error);
      throw new ApiError(500, "Failed to get notification", "Database Error");
    }
  },

  // Resend notification
  resendNotification: async (notificationId) => {
    try {
      const notification = await Notification.findById(notificationId);

      if (!notification) {
        throw new ApiError(404, "Notification not found", "Not Found");
      }

      if (notification.status === "sent") {
        throw new ApiError(
          400,
          "Notification already sent",
          "Already Sent"
        );
      }

      await emailTransporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: notification.email,
        subject: notification.subject,
        html: notification.content,
      });

      notification.status = "sent";
      notification.sentAt = new Date();
      await notification.save();

      return {
        success: true,
        message: "Notification resent successfully",
      };
    } catch (error) {
      if (error instanceof ApiError) throw error;
      console.error("Error resending notification:", error);
      throw new ApiError(
        500,
        "Failed to resend notification",
        "Email Error"
      );
    }
  },
};

export default notificationService;