import response from "../utils/response.js";
;
export const createPermissionValidator = (req, res, next) => {
    const { resource, action, path } = req.body;
    if (!resource || !action || !path) {
        return response(res, 'fail', "Resource, action and path are required.", null, 400);
    }
    next();
};
export const getPermissionsValidator = (req, res, next) => {
    next();
};
