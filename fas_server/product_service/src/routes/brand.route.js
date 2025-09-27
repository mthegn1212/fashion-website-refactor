import express from "express";
import brandController from "../controllers/brand.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
import { brandCreate } from "../schemas/brand.schema.js";
const router = express.Router();

router.post(
  "/",
  upload.single("image"),
  validate(brandCreate),
  brandController.createBrand
);
router.get("/", brandController.getBrands);
// router.put("/:id", validate(brandSchema), brandController.updateBrand);
// router.delete("/:id", brandController.deleteBrand);
// router.patch("/:id/avatar", brandController.updateAvtBrand);

export default router;
