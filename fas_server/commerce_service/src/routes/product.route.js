import express from "express";
import productController from "../controllers/product.controller.js";
import {
  productUpdateSchema,
  productCreateSchema,
} from "../schemas/product.schema.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  validate(productCreateSchema),
  productController.createProduct
);

router.delete("/:id", productController.deleteProduct);
router.get("/", productController.getProducts);

router.put(
  "/:id",
  validate(productUpdateSchema),
  productController.updateProduct
);

router.get("/slug/:slug", productController.getProductBySlug);
router.get("/category/:id", productController.getProductsByCategory);

router.get("/featured", productController.getFeaturedProducts);
// router.get("/search", productController.searchProducts);

router.get("/category/:categoryId", productController.getProductsByCategory);
router.get("/brand/:brandId", productController.getProductsByBrand);

// Get single product bằng ID hoặc slug
router.get("/:id", productController.getProductById);

export default router;
