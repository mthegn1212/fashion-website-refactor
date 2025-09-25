// routes/user.route.js
import express from "express";
import userController from "../controllers/user.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { updateRoleSchema } from "../schemas/user.schema.js";

const router = express.Router();

// User
router.get("/list/all", userController.getAll);
router.put("/:id/role", validate(updateRoleSchema), userController.updateRole);
// admin blook or delete user
// router.put("/:id/block", validate(updateRoleSchema), userController.blockUser);
// delete

// Cart
// router.post("/", validate(cartAddSchema), userController.addCart);
// router.put("/", validate(cartUpdateSchema), userController.updateCart);
// router.delete("/", validate(cartAddSchema), userController.removeCart);
// router.get("/", userController.getCart);
// router.get("/count", userController.getCartCount);

export default router;
