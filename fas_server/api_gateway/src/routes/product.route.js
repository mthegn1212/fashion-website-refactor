import express from "express";
import proxy from "express-http-proxy";
import { checkToken, checkRole } from "../middleware/auth.middleware.js";

const router = express.Router();
const PRODUCT_SERVICE_URL =
  process.env.PRODUCT_SERVICE_URL || "http://fas_product_service:8002";

// Proxy giữ nguyên path
const productServiceProxy = proxy(PRODUCT_SERVICE_URL, {
  proxyReqPathResolver: (req) => req.originalUrl,
});

// PRODUCT ROUTES
router.post("/", checkToken, productServiceProxy);
router.get("/:id", productServiceProxy);
router.get("/", productServiceProxy);
router.put("/:id", checkToken, productServiceProxy);
router.delete("/:id", checkToken, productServiceProxy);

// BRAND ROUTES
router.post("/brands", checkToken, checkRole(["admin"]), productServiceProxy);
router.get("/brands", productServiceProxy);
router.put(
  "/brands/:id",
  checkToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.delete(
  "/brands/:id",
  checkToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.patch(
  "/brands/:id/avatar",
  checkToken,
  checkRole(["admin"]),
  productServiceProxy
);

// CATEGORY ROUTES
router.post(
  "/categories",
  checkToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.get("/categories", productServiceProxy);
router.put(
  "/categories/:id",
  checkToken,
  checkRole(["admin"]),
  productServiceProxy
);
router.delete(
  "/categories/:id",
  checkToken,
  checkRole(["admin"]),
  productServiceProxy
);

// TAG ROUTES
router.post("/tags", checkToken, checkRole(["admin"]), productServiceProxy);
router.get("/tags", productServiceProxy);
router.put("/tags/:id", checkToken, checkRole(["admin"]), productServiceProxy);
router.delete(
  "/tags/:id",
  checkToken,
  checkRole(["admin"]),
  productServiceProxy
);

// REVIEW ROUTES
router.post("/reviews", checkToken, productServiceProxy);
router.get("/reviews/product/:productId", productServiceProxy);
router.put("/reviews/:id", checkToken, productServiceProxy);
router.delete("/reviews/:id", checkToken, productServiceProxy);

// VARIANT ROUTES
router.post("/variants", checkToken, checkRole(["admin"]), productServiceProxy);
router.get("/variants/:id", productServiceProxy);
router.get("/variants", productServiceProxy);
router.put(
  "/variants/:id",
  checkRole(["admin"]),
  checkToken,
  productServiceProxy
);
router.delete(
  "/variants/:id",
  checkRole(["admin"]),
  checkToken,
  productServiceProxy
);

export default router;
