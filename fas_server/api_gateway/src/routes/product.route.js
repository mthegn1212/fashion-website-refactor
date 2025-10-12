import express from "express";
import proxy from "express-http-proxy";
import { checkAccessToken, checkRole } from "../middleware/auth.middleware.js";

const router = express.Router();
const COMMERCE_SERVICE_URL =
  process.env.COMMERCE_SERVICE_URL || "http://fas_commerce_service:8002";

const productServiceProxy = proxy(COMMERCE_SERVICE_URL, {
  proxyReqPathResolver: (req) => req.originalUrl,
});

// PRODUCT ROUTES
router.post("/", checkAccessToken, productServiceProxy);
router.get("/:id", productServiceProxy);
router.get("/", productServiceProxy);
router.put("/:id", checkAccessToken, productServiceProxy);
router.delete("/:id", checkAccessToken, productServiceProxy);

// BRAND ROUTES
router.post(
  "/brands",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.get("/brands", productServiceProxy);
router.put(
  "/brands/:id",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.delete(
  "/brands/:id",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.patch(
  "/brands/:id/avatar",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);

// CATEGORY ROUTES
router.post(
  "/categories",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.get("/categories", productServiceProxy);
router.put(
  "/categories/:id",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.delete(
  "/categories/:id",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);

// TAG ROUTES
router.post(
  "/tags",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.get("/tags", productServiceProxy);
router.put(
  "/tags/:id",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.delete(
  "/tags/:id",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);

// REVIEW ROUTES
router.post("/reviews", checkAccessToken, productServiceProxy);
router.get("/reviews/product/:productId", productServiceProxy);
router.put("/reviews/:id", checkAccessToken, productServiceProxy);
router.delete("/reviews/:id", checkAccessToken, productServiceProxy);

// VARIANT ROUTES
router.post(
  "/variants",
  checkAccessToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.get("/variants/:id", productServiceProxy);
router.get("/variants", productServiceProxy);
router.put(
  "/variants/:id",
  checkRole(["admin"]),
  checkAccessToken,
  productServiceProxy
);
router.delete(
  "/variants/:id",
  checkRole(["admin"]),
  checkAccessToken,
  productServiceProxy
);

export default router;
