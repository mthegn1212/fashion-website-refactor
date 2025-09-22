import express from "express";
import authController from "../controllers/auth.controller.js";
import validate from "../middlewares/validate.middleware.js";
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  logoutSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  guestCheckoutSchema,
} from "../schemas/auth.schema.js";

const router = express.Router();

// Auth routes
router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.post(
  "/refresh-token",
  validate(refreshTokenSchema),
  authController.refreshToken
);
router.post("/logout", validate(logoutSchema), authController.logout);
router.post(
  "/change-password",
  validate(changePasswordSchema),
  authController.changePassword
);
router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  authController.forgotPassword
);
router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  authController.resetPassword
);

// Guest checkout route
router.post(
  "/guest-checkout",
  validate(guestCheckoutSchema),
  authController.guestCheckout
);

export default router;
