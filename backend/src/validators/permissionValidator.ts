import { Request, Response, NextFunction } from "express";
import response from "../utils/response.js";

interface permissionPayload { resource: string, action: string, path: string };

export const createPermissionValidator = (req: Request, res: Response, next: NextFunction) => {
    const { resource, action, path }: permissionPayload = req.body;

    if(!resource || !action || !path) {
        return response(res, 'fail', "Resource, action and path are required.", null, 400);
    }

    next();
}

export const getPermissionsValidator = (req: Request, res: Response, next: NextFunction) => {
    next();
};