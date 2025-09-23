import express from "express";
import userController from "../controllers/user.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { updateRoleSchema } from "../schemas/user.schema.js";

const router = express.Router();

// Cart
// router.post("/", validate(cartAddSchema), userController.addCart);
// router.put("/", validate(cartUpdateSchema), userController.updateCart);
// router.delete("/", validate(cartAddSchema), userController.removeCart);
// router.get("/", userController.getCart);
// router.get("/count", userController.getCartCount);

// routes/user.route.js

export default router;
