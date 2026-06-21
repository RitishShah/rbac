import { Request, Response, NextFunction } from "express";
import response from "../utils/response.js";

export const assignRoleToUserValidations = (req: Request, res: Response, next: NextFunction) => {
    const userId = Number(req.body.userId);
    const roleId = Number(req.body.roleId);

    if(!userId || !roleId) {
        return response(res, 'fail', "Both userId and roleId are required.", null, 400);
    } else if(!Number.isInteger(userId) || !Number.isInteger(roleId)) {
        return response(res, 'fail', "Both userId and roleId needs to be valid.", null, 400);
    }

    next();
};

export const assignPermissionToRoleValidator = (req: Request, res: Response, next: NextFunction) => {
    const roleId = Number(req.body.roleId);
    const permissionId = Number(req.body.permissionId);

    if(!roleId || !permissionId) {
        return response(res, 'fail', "Both roleId and permissionId are required.", null, 400);
    } else if(!Number.isInteger(roleId) || !Number.isInteger(permissionId)) {
        return response(res, 'fail', "Both roleId and permissionId needs to be valid.", null, 400);
    }

    next();
};