import express from "express";
import proxy from "express-http-proxy";
import { checkToken, checkRole } from "../middleware/auth.middleware.js";

const router = express.Router();
const USER_SERVICE_URL =
  process.env.USER_SERVICE_URL || "http://fas_user_service:8002";

// Tạo proxy có custom path
const userServiceProxy = proxy(USER_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return "/users" + req.url;
  },
});

// ================= USER =================
// GET all users (admin only)
router.get("/list/all", checkToken, checkRole(["admin"]), userServiceProxy);

// Update role (admin only)
router.put("/:id/role", checkToken, checkRole(["admin"]), userServiceProxy);

// ================= ADDRESS =================
// Add address
router.post("/address", checkToken, userServiceProxy);

// Get address list
router.get("/address", checkToken, userServiceProxy);

// Update address
router.patch("/address/:addressId", checkToken, userServiceProxy);

// Delete address
router.delete("/address/:addressId", checkToken, userServiceProxy);

// Set default address
router.patch("/address/:addressId/default", checkToken, userServiceProxy);

export default router;
