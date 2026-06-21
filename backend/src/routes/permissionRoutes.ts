import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkPermission from "../middlewares/checkPermission.js";
import PermissionController from "../controllers/permissionController.js";
const router = Router();

router.post("/create-permission", authMiddleware, checkPermission('PERMISSION', 'CREATE'), PermissionController.createPermission); // Create Permission
router.get("/permissions", authMiddleware, checkPermission('PERMISSION', 'READ'), PermissionController.getPermissions); // Get All Permissions

export default router;