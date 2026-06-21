const response = (res, type, message, data, code) => {
    let finalMessage = "";
    if (type === "success") {
        finalMessage = message ?? "success";
        return res.status(code ?? 200).json({ message: finalMessage, code: code ?? 200, success: true, data });
    }
    // fail case
    finalMessage = message ?? "Something went wrong. Please try again later.";
    return res.status(code ?? 403).json({ message: finalMessage, code: code ?? 403, success: false, data });
};
export default response;
