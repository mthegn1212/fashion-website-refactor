import express from "express";
import proxy from "express-http-proxy";
import { checkAccessToken, checkRole } from "../middleware/auth.middleware.js";

const router = express.Router();
const USER_SERVICE_URL =
  process.env.USER_SERVICE_URL || "http://fas_user_service:8001";

// Tạo proxy
const userServiceProxy = proxy(USER_SERVICE_URL, {
  proxyReqPathResolver: (req) => req.originalUrl,
});

router.post("/register", userServiceProxy);
router.get("/:id", checkAccessToken, userServiceProxy);

// ADMIN ONLY ROUTES
// GET all users (admin only)
router.get(
  "/admin/list/all",
  checkAccessToken,
  checkRole(["admin"]),
  userServiceProxy
);

// Update role (admin only)
router.put(
  "admin/:id/role",
  checkAccessToken,
  checkRole(["admin"]),
  userServiceProxy
);

// ================= ADDRESS =================
// // Add address
router.post("/address", checkAccessToken, userServiceProxy);

// // Get address list
router.get("/address/:userId", checkAccessToken, userServiceProxy);

// // Update address
// router.patch("/address/:addressId", checkAccessToken, userServiceProxy);

// // Delete address
// router.delete("/address/:addressId", checkAccessToken, userServiceProxy);
// // Set default address
// router.patch("/address/:addressId/default", checkAccessToken, userServiceProxy);

export default router;
