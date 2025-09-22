// routes/address.route.js
import express from "express";
import userController from "../controllers/user.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { addressSchema, updateAddressSchema } from "../schemas/address.schema.js";

const router = express.Router();

// Address
router.post("/address", validate(addressSchema), userController.addAddress);
router.get("/address", userController.getAddress);
router.patch("/address/:addressId", validate(updateAddressSchema), userController.updateAddress);
router.delete("/address/:addressId", userController.deleteAddress);
router.patch("/address/:addressId/default", userController.setDefaultAddress);

export default router;