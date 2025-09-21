// gateway/src/routes/auth.route.js
import express from "express";
import proxy from "express-http-proxy";
import { checkToken } from "../middleware/auth.middleware.js";

const router = express.Router();
const AUTH_SERVICE_URL =
  process.env.AUTH_SERVICE_URL || "http://auth-service:8001";

const authServiceProxy = proxy(AUTH_SERVICE_URL);

// Public routes
router.post("/login", (req, res, next) => authServiceProxy(req, res, next));
router.post("/register", (req, res, next) => authServiceProxy(req, res, next));
router.post("/refresh-token", (req, res, next) =>
  authServiceProxy(req, res, next)
);
router.post("/forgot-password", (req, res, next) =>
  authServiceProxy(req, res, next)
);
router.post("/reset-password", (req, res, next) =>
  authServiceProxy(req, res, next)
);

// Protected routes
router.post("/change-password", checkToken, (req, res, next) =>
  authServiceProxy(req, res, next)
);
router.post("/logout", checkToken, (req, res, next) =>
  authServiceProxy(req, res, next)
);

// // Các route public
// const publicRoutes = [
//   "/login",
//   "/register",
//   "/refresh-token",
//   "/forgot-password",
//   "/reset-password",
// ];

// // Các route cần bảo vệ
// const protectedRoutes = ["/change-password", "/logout"];

// // Gắn route public
// publicRoutes.forEach((route) => {
//   router.post(route, (req, res, next) => authServiceProxy(req, res, next));
// });

// // Gắn route protected
// protectedRoutes.forEach((route) => {
//   router.post(route, checkToken, (req, res, next) =>
//     authServiceProxy(req, res, next)
//   );
// });
export default router;
