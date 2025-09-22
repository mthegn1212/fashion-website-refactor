// routes/address.route.js
import express from "express";
import userController from "../controllers/user.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { addressSchema, updateAddressSchema } from "../schemas/address.schema.js";

const router = express.Router();

router.post("/", validate(addressSchema), userController.addAddress);
router.get("/:userId/address", userController.getAddress);
router.patch("/:addressId", validate(updateAddressSchema), userController.updateAddress);
router.delete("/:addressId", userController.deleteAddress);
router.patch("/:addressId/default", userController.setDefaultAddress);

export default router;