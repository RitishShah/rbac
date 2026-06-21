import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import response from "../utils/response.js";

const authMiddleware = (req:Request, res:Response, next:NextFunction) => {
    const authHeader = req.headers.authorization;
    console.log("authHeader", authHeader);
    if(authHeader === null || authHeader === undefined || !authHeader.startsWith('Bearer ')) {
        return response(res, 'fail', "Unauthorized User.", null, 401);
    }
    
    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET!, (err, user) => {
        if(err) {
            console.log(err.message);
            return res.status(401).json({ message: "Unauthorized User." });
        }
        req.user = user as authUser;
        next();
    });
};

export default authMiddleware;