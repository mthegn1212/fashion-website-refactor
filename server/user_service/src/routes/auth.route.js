import express from "express";
import * as authController from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/users", authController.register);
router.post("/users/validate", authController.validate);
router.get("/users/:id", authController.getById);
router.get("/users/by-email/:email", authController.getByEmail);
router.put("/users/:id/password", authController.changePassword);

export default router;