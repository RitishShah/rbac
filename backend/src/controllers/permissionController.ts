import { Request, Response } from "express";
import response from "../utils/response.js";
import prisma from "../config/prisma.js";

interface permissionPayload { resource: string, action: string, path: string };

class PermissionController {
    static async createPermission(req: Request, res: Response) {
        try {
            const { resource, action, path }: permissionPayload = req.body;
            const permissionExist = await prisma.permission.findFirst({ where: { resource, action } });

            if(permissionExist) {
                return response(res, 'fail', "Permission already exist.", null, 409);
            }
            const permission = await prisma.permission.create({ data: { resource, action, path } });
            
            return response(res, 'success', "Permission created successfully.", permission, 201);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    };

    static async getPermissions(req: Request, res: Response) {
        try {
            const permissions = await prisma.permission.findMany();
            return response(res, 'success', "All permissions fetched successfully.", permissions, 200);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    };
};

export default PermissionController;