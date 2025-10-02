import express from "express";
import variantController from "../controllers/variant.controller.js";
import { variantCreateSchema, variantUpdateSchema } from "../schemas/variant.schema.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post("/", validate(variantCreateSchema), variantController.createVariant);
router.get("/:id", variantController.getVariantById);
router.get("/", variantController.getVariants);
router.put("/:id", validate(variantUpdateSchema), variantController.updateVariant);
router.delete("/:id", variantController.deleteVariant);

export default router;