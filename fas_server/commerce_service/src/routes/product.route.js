import express from "express";
import productController from "../controllers/product.controller.js";
import {
  productUpdateSchema,
  productCreateSchema,
} from "../schemas/product.schema.js";
import { upload } from "../middlewares/upload.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

// Product creation với ảnh
router.post(
  "/",
  upload.array("images", 1),
  validate(productCreateSchema),
  productController.createProduct
);

router.post("/block/:id", productController.isActiveProduct);

// Get products với các filter
router.get("/", productController.getProducts);

router.get("/featured", productController.getFeaturedProducts);
router.get("/search", productController.searchProducts);
router.get("/category/:categoryId", productController.getProductsByCategory);
router.get("/brand/:brandId", productController.getProductsByBrand);

// Get single product bằng ID hoặc slug
router.get("/:id", productController.getProductById);
router.get("/slug/:slug", productController.getProductBySlug);

// Update product (có thể có ảnh mới)
router.put(
  "/:id",
  upload.array("images", 4),
  validate(productUpdateSchema),
  productController.updateProduct
);

// Delete product
router.delete("/:id", productController.deleteProduct);

// THÊM: Routes quản lý ảnh
// router.patch(
//   "/:id/images",
//   upload.array("images", 4),
//   productController.addProductImages
// );

// router.patch(
//   "/:id/primary-image",
//   validate({ imageUrl: Joi.string().uri().required() }), // Thêm schema nếu cần
//   productController.setPrimaryImage
// );

// router.delete(
//   "/:id/images",
//   validate({ imageUrl: Joi.string().uri().required() }),
//   productController.removeProductImage
//);

export default router;
