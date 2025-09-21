// gateway/src/routes/user.route.js
import express from "express";
import proxy from "express-http-proxy";
import { checkToken, checkRole } from "../middleware/auth.middleware.js";

const router = express.Router();
const USER_SERVICE_URL =
  process.env.USER_SERVICE_URL || "http://user-service:8002";

const userServiceProxy = proxy(USER_SERVICE_URL);

// User routes
router.get("/", checkToken, checkRole(["admin"]), (req, res, next) =>
  userServiceProxy(req, res, next)
);
router.put("/:id/role", checkToken, checkRole(["admin"]), (req, res, next) =>
  userServiceProxy(req, res, next)
);

// Wishlist routes
router.post("/wishlist", checkToken, (req, res, next) =>
  userServiceProxy(req, res, next)
);
router.delete("/wishlist", checkToken, (req, res, next) =>
  userServiceProxy(req, res, next)
);
router.get("/wishlist", checkToken, (req, res, next) =>
  userServiceProxy(req, res, next)
);

export default router;
