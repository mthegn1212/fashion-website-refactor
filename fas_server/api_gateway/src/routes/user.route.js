import express from "express";
import proxy from "express-http-proxy";
import { checkToken, checkRole } from "../middleware/auth.middleware.js";

const router = express.Router();
const USER_SERVICE_URL =
  process.env.USER_SERVICE_URL || "http://fas_user_service:8001";

// Tạo proxy có custom path
const userServiceProxy = proxy(USER_SERVICE_URL, {
  proxyReqPathResolver: (req) => req.originalUrl,
});

// AUTH ROUTES
// Public routes
router.post("/auth/login", userServiceProxy);
router.post("/auth/refresh-token", userServiceProxy);
router.post("/auth/forgot-password", userServiceProxy);
router.post("/auth/reset-password", userServiceProxy);
// Protected routes
router.post("/auth/change-password", checkToken, userServiceProxy);
router.post("/auth/logout", checkToken, userServiceProxy);

// USER ROUTES
router.post("/register", userServiceProxy);
router.post("/profile/:id", checkToken, userServiceProxy);

// ADMIN ONLY ROUTES
// GET all users (admin only)
<<<<<<< HEAD
router.get(
  "/admin/list/all",
  checkToken,
  checkRole(["admin"]),
  userServiceProxy
);

=======
router.get("/admin/list/all", checkToken, checkRole(["admin"]), userServiceProxy);
>>>>>>> 217a474c905883e822e4607250e8597cfd466163
// Update role (admin only)
router.put(
  "admin/:id/role",
  checkToken,
  checkRole(["admin"]),
  userServiceProxy
);

// ================= ADDRESS =================
// Add address
router.post("/address", checkToken, userServiceProxy);

// Get address list
router.get("/address/:userId", checkToken, userServiceProxy);

// Update address
router.patch("/address/:addressId", checkToken, userServiceProxy);

// Delete address
router.delete("/address/:addressId", checkToken, userServiceProxy);
// Set default address
router.patch("/address/:addressId/default", checkToken, userServiceProxy);

export default router;
