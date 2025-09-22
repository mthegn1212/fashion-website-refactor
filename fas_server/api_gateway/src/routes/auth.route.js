import express from "express";
import proxy from "express-http-proxy";
import { checkToken } from "../middleware/auth.middleware.js";

const router = express.Router();

// Đúng với service name trong docker-compose
const AUTH_SERVICE_URL =
  process.env.AUTH_SERVICE_URL || "http://fas_auth_service:8001";

// Proxy với custom path
const authServiceProxy = proxy(AUTH_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    // giữ nguyên path sau /api/auth
    return `/api/auth${req.url}`;
  },
});

// Public routes
router.post("/login", authServiceProxy);
router.post("/register", authServiceProxy);
router.post("/refresh-token", authServiceProxy);
router.post("/forgot-password", authServiceProxy);
router.post("/reset-password", authServiceProxy);

// Protected routes
router.post("/change-password", checkToken, authServiceProxy);
router.post("/logout", checkToken, authServiceProxy);

export default router;
