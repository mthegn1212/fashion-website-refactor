import express from "express";
import variantController from "../controllers/variant.controller.js";
import { variantCreateSchema, variantUpdateSchema } from "../schemas/variant.schema.js";
import validate from "../middlewares/validate.middleware.js";
import { upload } from '../middlewares/upload.middleware.js';

const router = express.Router();

router.post("/", 
  upload.array("images", 5),
  validate(variantCreateSchema), 
  variantController.createVariant
);
router.get("/:id", variantController.getVariantById);
router.get("/", variantController.getVariants);
router.put("/:id", validate(variantUpdateSchema), variantController.updateVariant);
router.delete("/:id", variantController.deleteVariant);

export default router;