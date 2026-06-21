import { Response } from "express";

type ResponseType = "success" | "fail";

const response = (res: Response, type: ResponseType, message?: string[] | string, data?: unknown, code?: number): Response => {
  let finalMessage: string | string[] = "";

  if (type === "success") {
    finalMessage = message ?? "success";
    return res.status(code ?? 200).json({ message: finalMessage, code: code ?? 200, success: true, data });
  }

  // fail case
  finalMessage = message ?? "Something went wrong. Please try again later.";
  return res.status(code ?? 403).json({ message: finalMessage, code: code ?? 403, success: false, data });
};

export default response;