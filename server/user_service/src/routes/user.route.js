// routes/user.route.js
import express from "express";
import * as userController from "../controllers/user.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { updateRoleSchema, wishlistSchema } from "../schemas/user.schema.js";

const router = express.Router();

// User
router.get("/", userController.getAll);
router.put("/:id/role", validate(updateRoleSchema), userController.updateRole);

// Wishlist
router.post("/wishlist", validate(wishlistSchema), userController.addWishlist);
router.delete("/wishlist", validate(wishlistSchema), userController.removeWishlist);
router.get("/wishlist", userController.getWishlist);

export default router;