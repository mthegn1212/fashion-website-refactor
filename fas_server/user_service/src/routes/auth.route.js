import express from "express";
import authController from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/", authController.register);
router.post("/validate", authController.validate);
router.get("/by-email/:email", authController.getByEmail);
router.get("/:id", authController.getById);
router.put("/:id/password", authController.changePassword);

export default router;
