import express from "express";
import productController from "../controllers/product.controller.js";
import {
  productUpdateSchema,
  productCreateSchema,
} from "../schemas/product.schema.js";
import { upload } from "../middlewares/upload.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  upload.array("images", 4),
  validate(productCreateSchema),
  productController.createProduct
);
router.get("/:id", productController.getProductById);
router.get("/", productController.getProducts);

router.put(
  "/:id",
  validate(productUpdateSchema),
  productController.updateProduct
);
router.delete("/:id", productController.deleteProduct);

export default router;
