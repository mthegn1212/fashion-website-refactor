import express from "express";
import createServiceProxy from "../lib/proxyFactory.js";
import { checkAccessToken } from "../middleware/auth.middleware.js";

const router = express.Router();

const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL;
const notificationServiceProxy = createServiceProxy(NOTIFICATION_SERVICE_URL);

// ================= PUBLIC ROUTES =================
// Send Order OTP (called from Order Service or directly)
router.post("/send-order-otp", notificationServiceProxy);

// Send Forgot Password OTP (called from Auth flow)
router.post("/send-forgot-password-otp", notificationServiceProxy);

// Verify OTP (public - can be called during order/auth flow)
router.post("/verify-otp", notificationServiceProxy);

// ================= PROTECTED ROUTES =================
// Get user notifications (requires authentication)
router.get("/user/:userId", checkAccessToken, notificationServiceProxy);

// Get notification by ID (requires authentication)
router.get("/:id", checkAccessToken, notificationServiceProxy);

// Resend notification (requires authentication)
router.post("/:id/resend", checkAccessToken, notificationServiceProxy);

export default router;