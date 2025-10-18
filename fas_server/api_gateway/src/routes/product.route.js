import express from "express";
import proxy from "express-http-proxy";
import { checkAccessToken, checkRole } from "../middleware/auth.middleware.js";
import createServiceProxy from "../lib/proxyFactory.js";

const router = express.Router();
const COMMERCE_SERVICE_URL = process.env.COMMERCE_SERVICE_URL;

const productServiceProxy = createServiceProxy(COMMERCE_SERVICE_URL);

// PRODUCT ROUTES
router.post("/", checkAccessToken, productServiceProxy);
router.get("/:id", productServiceProxy);
router.get("/", productServiceProxy);
router.put("/:id", checkAccessToken, productServiceProxy);
router.post("/block/:id", checkAccessToken, productServiceProxy);
router.delete("/:id", checkAccessToken, productServiceProxy);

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

export default router;
