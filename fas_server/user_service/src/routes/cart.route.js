import express from "express";

import cartController from "../controllers/cart.controller.js";
import validate from "../middlewares/validate.middleware.js";
import {
    cartAddSchema,
    cartUpdateSchema
} from "../schemas/cart.schema.js"

const router = express.Router();

// Cart
router.post("/", validate(cartAddSchema), cartController.addCart);
router.put("/", validate(cartUpdateSchema), cartController.updateCart);
router.delete("/", validate(cartAddSchema), cartController.removeCart);
router.get("/", cartController.getCart);
router.get("/count", cartController.getCartCount);

export default router;
