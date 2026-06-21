import response from "../utils/response.js";
export const createRoleValidations = (req, res, next) => {
    const { name, permissions } = req.body;
    let errorMsg = [];
    if (!name) {
        errorMsg.push("Role name is required.");
    }
    if (!Array.isArray(permissions)) {
        errorMsg.push("Permissions should be of type array");
    }
    else if (permissions.length == 0) {
        errorMsg.push("Ateast one permission is required.");
    }
    if (errorMsg.length > 0) {
        return response(res, 'fail', errorMsg, null, 400);
    }
    next();
};
export const deleteRoleValidations = (req, res, next) => {
    const id = Number(req.params.id);
    if (!id) {
        return response(res, 'fail', "Role Id is required.");
    }
    else if (!Number.isInteger(id) || id <= 0) {
        return response(res, 'fail', "Role Id needs to be valid.", null, 400);
    }
    next();
};
