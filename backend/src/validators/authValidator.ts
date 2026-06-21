import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import prisma from "../config/prisma.js";
import response from "../utils/response.js";
import { validateEmail, validatePassword, validateUserName } from "../utils/helper.js";

interface loginPayload { email: string, password: string }
interface registerPayload { userName: string, email: string, password: string }

export const createUserValidations = (req: Request, res: Response, next: NextFunction) => {
    const bodyData: registerPayload = req.body;
    let errorMsg: string[] = [];

    console.log("Validations", bodyData);

    // if(!bodyData.userName) {
    //     errorMsg.push("Username is required to register.");
    // } else {
    //     if(!validateUserName(bodyData.userName)) {
    //         errorMsg.push("UserName should be atleast 8 characters long.");
    //     }
    // }

    if(!bodyData.email) {
        errorMsg.push('Email is required');
    } else {
        if(!validateEmail(bodyData.email)) {
            errorMsg.push("Invalid Email Format!!");
        }
    }

    if(!bodyData.password) {
        errorMsg.push('password  is required')
    } else {
        if (!validatePassword(bodyData.password)) {
            errorMsg.push("Minimum eight characters, at least one letter, one number and one special character");
        }
    }

    if (errorMsg.length > 0) {
        return response(res, 'fail', errorMsg, null, 400);
    }

    bcrypt.hash(bodyData.password, 12, (error, result) => {
        if(error){
            return response(res, 'fail', error.message, null, 400);
        }else{
            bodyData['password'] = result;
            req.body = bodyData;
            next()
        }
    })
};

export const loginValidations = (req: Request, res: Response, next: NextFunction) => {
    const bodyData: loginPayload = req.body;
    let errorMsg: string[] = [];

    if (!bodyData.email) {
        errorMsg.push('Email is required');
    } else {
        if (!validateEmail(bodyData.email)) {
            errorMsg.push("Invalid Email Format!!");
        }
    }

    if (!bodyData.password) {
        errorMsg.push("password  is required");
    }

    if (errorMsg.length > 0) {
        return response(res, 'fail', errorMsg, null, 400);
    } else {
        req.body = bodyData;
        next();
    }
};