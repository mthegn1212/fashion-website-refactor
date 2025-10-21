import express from "express";
import variantController from "../controllers/variant.controller.js";
import { variantCreateSchema } from "../schemas/variant.schema.js";
import validate from "../middlewares/validate.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

// Variant creation với ảnh
router.post(
  "/",
  upload.array("images", 1),
  validate(variantCreateSchema),
  variantController.createVariant
);

// Get variants với các filter
router.get("/", variantController.getVariants);
router.get("/product/:id", variantController.getVariantsByProduct);
router.get("/low-stock", variantController.getLowStockVariants);

<<<<<<< HEAD
=======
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

>>>>>>> 62ec979ba22c8ca2695c8bfb6b88a6cc3384b772
// Get single variant
router.get("/:id", variantController.getVariantById);

// Update variant

router.put(
  "/:id",
  upload.array("images", 1),
  // validate(variantUpdateSchema),
  variantController.updateVariant
);

// Delete variant
router.delete("/:id", variantController.deleteVariant);

export default router;
