import express from "express";
import variantController from "../controllers/variant.controller.js";
import {
  variantCreateSchema,
  variantUpdateSchema,
  stockUpdateSchema,
  bulkStockUpdateSchema,
} from "../schemas/variant.schema.js";
import validate from "../middlewares/validate.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

// Variant creation với ảnh
router.post(
  "/",
  upload.array("images", 3),
  validate(variantCreateSchema),
  variantController.createVariant
);

// Get variants với các filter
router.get("/", variantController.getVariants);
router.get("/product/:productId", variantController.getVariantsByProduct);
router.get("/low-stock", variantController.getLowStockVariants);

// Stock management
router.patch(
  "/:id/stock",
  validate(stockUpdateSchema),
  variantController.updateStock
);
router.patch(
  "/bulk/stock",
  validate(bulkStockUpdateSchema),
  variantController.bulkUpdateStocks
);

// Get single variant
router.get("/:id", variantController.getVariantById);

// Update variant
router.put(
  "/:id",
  upload.array("images", 3),
  validate(variantUpdateSchema),
  variantController.updateVariant
);

// Delete variant
router.delete("/:id", variantController.deleteVariant);

export default router;
