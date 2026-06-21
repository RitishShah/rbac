import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkPermission from "../middlewares/checkPermission.js";
import RoleController from "../controllers/roleController.js";
import { createRoleValidations, deleteRoleValidations } from "../validators/roleValidator.js";
const router = Router();

router.post("/create-role", authMiddleware, checkPermission('ROLE', 'CREATE'), createRoleValidations, RoleController.createRole); // Create Role.
router.get("/roles", authMiddleware, checkPermission('ROLE', 'READ'), RoleController.getAllRoles); // Get All Roles.
router.delete("/role/:id", authMiddleware, checkPermission('ROLE', 'DELETE'), deleteRoleValidations, RoleController.deleteRole); // Delete Role.

export default router;