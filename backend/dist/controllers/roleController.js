import response from "../utils/response.js";
import prisma from "../config/prisma.js";
class RoleController {
    static async createRole(req, res) {
        try {
            const { name, permissions } = req.body;
            const roleExist = await prisma.role.findUnique({ where: { name } });
            if (roleExist) {
                return response(res, 'fail', "Role already exist with provided name", null, 409);
            }
            const role = await prisma.role.create({
                data: { name, rolepermission: { create: permissions.map(({ resource, action }) => ({
                            permission: { connectOrCreate: { where: { resource_action: { resource, action } }, create: { resource, action } } }
                        })) } },
                include: { rolepermission: { include: { permission: true } } }
            });
            return response(res, 'success', "Role created successfully", role, 201);
        }
        catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }
    static async getAllRoles(req, res) {
        try {
            const roles = await prisma.role.findMany({ include: { rolepermission: { include: { permission: true } } } });
            return response(res, 'success', "All roles fetched successfully", roles, 200);
        }
        catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }
    static async deleteRole(req, res) {
        try {
            const id = Number(req.params.id);
            const roleExist = prisma.role.findUnique({ where: { id } });
            if (!roleExist) {
                return response(res, 'fail', "Role doesn't exist with provided Id", null, 404);
            }
            await prisma.role.delete({ where: { id } });
            return response(res, 'success', "Role deleted successfully.", null, 200);
        }
        catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }
}
;
export default RoleController;
