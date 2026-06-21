import { Request, Response } from "express";
import response from "../utils/response.js";
import prisma from "../config/prisma.js";

interface assignRoleBody { userId: number, roleId: number };

class AssignController {
    static async assignRoleToUser(req: Request, res: Response) {
        try {
            const userId: number = Number(req.body.userId);
            const roleId: number = Number(req.body.roleId);

            const user = await prisma.user.findUnique({ where: { id: userId }, include: { userrole: { include: { role: true } } } });
            if(!user) {
                return response(res, 'fail', "User doesn't exist for provided user id.", null, 404);
            }
            
            const role = await prisma.role.findUnique({ where: { id: roleId } });
            if(!role) {
                return response(res, 'fail', "Role doesn't exist for provided role id", null, 404);
            }

            const hasRole = user.userrole.some((roleItr) => roleItr.roleId === roleId);
            if(hasRole) {
                return response(res, 'fail', "Role already assigned to user.", null, 409);
            }

            await prisma.user.update({ 
                where: { id: userId }, 
                data: { userrole: { connectOrCreate: { where: { userId_roleId: { userId, roleId } }, create: { role: { connect: { id: roleId } } } } } } 
            });

            return response(res, 'success', "Role assigned to User successfully.", null, 200);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }

    static async assignPermissionToRole(req: Request, res: Response) {
        try {
            const roleId = Number(req.body.roleId);
            const permissionId = Number(req.body.permissionId);

            const role = await prisma.role.findUnique({ where: {id: roleId}, include: { rolepermission: { include: { permission: true } } } });
            if(!role) {
                return response(res, 'fail', "Role doesn't exist for provided role id.", null, 404);
            }

            const permission = await prisma.permission.findUnique({ where: { id: permissionId } });
            if(!permission) {
                return response(res, 'fail', "Permission doesn't exist for provided permission id", null, 404);
            }

            const hasPermission = role.rolepermission.some((permissionItr) => permissionItr.permissionId === permissionId);
            if(hasPermission) {
                return response(res, 'fail', "Permission already assigned to user.", null, 409);
            }

            await prisma.role.update({ 
                where: { id: roleId }, 
                data: { rolepermission: { connectOrCreate: { where: { roleId_permissionId: { roleId, permissionId } }, create: { permission: { connect: { id: permissionId } } } } } }
            });

            return response(res, 'success', "Permission assigned to Role successfully.", null, 200);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }
};

export default AssignController;