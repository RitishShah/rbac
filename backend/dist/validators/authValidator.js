import bcrypt from "bcrypt";
import response from "../utils/response.js";
import { validateEmail, validatePassword } from "../utils/helper.js";
export const createUserValidations = (req, res, next) => {
    const bodyData = req.body;
    let errorMsg = [];
    console.log("Validations", bodyData);
    // if(!bodyData.userName) {
    //     errorMsg.push("Username is required to register.");
    // } else {
    //     if(!validateUserName(bodyData.userName)) {
    //         errorMsg.push("UserName should be atleast 8 characters long.");
    //     }
    // }
    if (!bodyData.email) {
        errorMsg.push('Email is required');
    }
    else {
        if (!validateEmail(bodyData.email)) {
            errorMsg.push("Invalid Email Format!!");
        }
    }
    if (!bodyData.password) {
        errorMsg.push('password  is required');
    }
    else {
        if (!validatePassword(bodyData.password)) {
            errorMsg.push("Minimum eight characters, at least one letter, one number and one special character");
        }
    }
    if (errorMsg.length > 0) {
        return response(res, 'fail', errorMsg, null, 400);
    }
    bcrypt.hash(bodyData.password, 12, (error, result) => {
        if (error) {
            return response(res, 'fail', error.message, null, 400);
        }
        else {
            bodyData['password'] = result;
            req.body = bodyData;
            next();
        }
    });
};
export const loginValidations = (req, res, next) => {
    const bodyData = req.body;
    let errorMsg = [];
    if (!bodyData.email) {
        errorMsg.push('Email is required');
    }
    else {
        if (!validateEmail(bodyData.email)) {
            errorMsg.push("Invalid Email Format!!");
        }
    }
    if (!bodyData.password) {
        errorMsg.push("password  is required");
    }
    if (errorMsg.length > 0) {
        return response(res, 'fail', errorMsg, null, 400);
    }
    else {
        req.body = bodyData;
        next();
    }
};
