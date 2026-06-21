import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkPermission from "../middlewares/checkPermission.js";
import { assignPermissionToRoleValidator, assignRoleToUserValidations } from "../validators/assignValidator.js";
import AssignController from "../controllers/assignController.js";
const router = Router();

router.post("/role-to-user", authMiddleware, checkPermission('ROLE', 'UPDATE'), assignRoleToUserValidations, AssignController.assignRoleToUser); // Assign Role to User.
router.post("/permission-to-role", authMiddleware, checkPermission('PERMISSION', 'UPDATE'), assignPermissionToRoleValidator, AssignController.assignPermissionToRole); // Assign Permission to Role.

export default router;