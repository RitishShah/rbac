import { Request, Response } from "express";
import prisma from "../config/prisma.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import response from "../utils/response.js";
import { sendToken as jwtTokenCookie } from "../utils/jwtTokenCookie.js";

interface AuthPayloadType { name: string; email: string; password: string }

class AuthController {
    static async register(req:Request, res:Response) {
        try {
            const body:AuthPayloadType = req.body;

            const userExist = await prisma.user.findUnique({ where: { email: body.email } });
            if(userExist) {
                return response(res, 'fail', 'Mail already exists !!', null, 409);
            }

            const roleExist = await prisma.role.findUnique({ where: { name: 'User' }});
            if(!roleExist) {
                return response(res, 'fail', "Role doesn't exist in db.", null, 500);
            }

            const user = await prisma.user.create({
                data: {
                    ...body,
                    userrole: { create: [{ role: { connect: { id: roleExist.id } } }] }
                },
                include: {
                    userrole: { include: { role: true } }
                }
            });
            let JWTPayload = { id: user.id, email: user.email };
            const token = jwt.sign(JWTPayload, process.env.JWT_SECRET!, { expiresIn: "7d" });
            jwtTokenCookie(res, token);

            const { password, ...safeUser } = user;
            return response(res, 'success', "User logged In successfully", {user: safeUser, token: token}, 201);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    };

    static async login(req:Request, res:Response) {
        try {
            const body:AuthPayloadType = req.body;

            const user = await prisma.user.findUnique({ where: { email: body.email }, include: { userrole: { include: { role: { include: { rolepermission: { include: { permission: true } } } } } } } });
            if(!user) {
                return response(res, 'fail', "User doesn't exist", null, 401);
            }

            const isMatch = await bcrypt.compare(body.password, user.password);
            if(!isMatch) {
                return response(res, 'fail', 'Auth Failed', null, 401);
            }

            const safeUser = {
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
                userrole: user.userrole,
                paths: [...new Set(user.userrole.flatMap((ur) => ur.role.rolepermission.map((rp) => rp.permission.path)))]
            }

            const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET!, { expiresIn: "7d" });
            // const userInfo = { "email": user.email, "createdAt": user.createdAt }
            // const { password, ...safeUser } = user;
            console.log("login user", token);
            jwtTokenCookie(res, token);
            
            return response(res, 'success', "Auth Successfull", {user: safeUser, token: token}, 200);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    };

    static async getMe(req:Request, res:Response) {
        try {
            const userData = req.user;
            console.log(userData);
            const id = userData?.id;
            const user = await prisma.user.findUnique({ where: { id }, include: { userrole: { include: { role: { include: { rolepermission: { include: { permission: true } } } } } } } });
            if(!user) {
                return response(res, 'fail', "User doesn't exist", null, 404);
            }
            const { password, ...safeUser } = user;
            return response(res, 'success', "Myself data is fetched.", {user: safeUser}, 200);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }
    static async updateMe(req:Request, res:Response) {
        try {
            const userData = req.user;
            const id = userData?.id;
            const { name, email } = req.body;

            interface UpdatedData { name?: string; email?: string }
            const updatedData: UpdatedData = {};

            if(name) {
                updatedData.name = name;
            }
            if(email) {
                updatedData.email = email;
            }

            const user = await prisma.user.update({ where: { id }, data: updatedData});
            return response(res, 'success', "Myself data is updated.", user, 200);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }

    static async userList(req: Request, res: Response) {
        try {
            const users = await prisma.user.findMany({ include: { userrole: { include: { role: { include: { rolepermission: { include: { permission: true } } } } } } } });
            return response(res, 'success', "Users data fetched successfully.", users, 200);
        } catch (error) {
            if (error instanceof Error) {
                return response(res, 'fail', error.message, null, 500);
            }
            return response(res, 'fail', 'Unknown error occurred', null, 500);
        }
    }
};

export default AuthController;