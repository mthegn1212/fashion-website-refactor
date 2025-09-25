import express from "express";
import productController from "../controllers/product.controller.js";
import { productSchema } from "../schemas/validate.schema.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post("/", validate(productSchema), productController.createProduct);
router.get("/:id", productController.getProductById);
router.get("/", productController.getProducts);
router.put("/:id", validate(productSchema), productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

export default router;
