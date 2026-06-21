import { Router } from "express";
import { createUserValidations, loginValidations } from "../validators/authValidator.js";
import AuthController from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
const router = Router();

router.post("/create-user", createUserValidations, AuthController.register);
router.post("/login", loginValidations, AuthController.login);
router.get("/me", authMiddleware, AuthController.getMe);
router.patch("/me", authMiddleware, AuthController.updateMe);
router.get("/user-list", authMiddleware, AuthController.userList);

export default router;