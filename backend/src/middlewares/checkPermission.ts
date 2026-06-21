import { NextFunction, Request, Response } from "express";
import response from "../utils/response.js";
import prisma from "../config/prisma.js";

const checkPermission = (resource: string, action: string) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userData = req.user;
            const userId = userData?.id;
            
            const user = await prisma.user.findUnique({ 
                where: { id: userId }, 
                include: { userrole: { include: { role: { include: { rolepermission: { include: { permission: true } } } } }  } }
            });

            if(!user) {
                return response(res, 'fail', "User not found.", null, 404);
            }

            if(user.userrole?.some((userRole) => userRole.role.name === "Admin")) next();

            const hasPermission = user.userrole?.some((userRole) => userRole.role.rolepermission.some((rolePermission) => 
                rolePermission.permission.resource === resource && rolePermission.permission.action === action
            ));

            console.log(user.userrole);

            if(!hasPermission) return response(res, 'fail', "Access Denied", null, 403);

            next();
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }
};

export default checkPermission;