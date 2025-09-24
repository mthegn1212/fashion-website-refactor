import express from "express";

import cartController from "../controllers/cart.controller.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

// Cart
router.post("/", validate(cartAddSchema), cartController.addCart);
router.put("/", validate(cartUpdateSchema), cartController.updateCart);
router.delete("/", validate(cartAddSchema), cartController.removeCart);
router.get("/", userController.getCart);
router.get("/count", userController.getCartCount);

export default router;
