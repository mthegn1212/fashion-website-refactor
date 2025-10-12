// routes/user.route.js
import express from "express";
import userController from "../controllers/user.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { updateRoleSchema, registerSchema } from "../schemas/user.schema.js";

const router = express.Router();

router.post("/register", validate(registerSchema), userController.register);

router.get("/:id", userController.getProfile);
router.get("/list/all", userController.getAll);
// router.put("/:id/role", validate(updateRoleSchema), userController.updateRole);
// admin blook or delete user
// router.put("/:id/block", validate(updateRoleSchema), userController.blockUser);
// delete

export default router;
