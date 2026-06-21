import express, { Application, Request, Response } from "express";
import cors from "cors";
import response from "./utils/response.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import roleRoutes from "./routes/roleRoutes.js";
import permissionRoutes from "./routes/permissionRoutes.js";
import assignRoutes from "./routes/assignRoutes.js";

const app: Application = express();

// * Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.get("/", (req: Request, res: Response): Response => {
  return response(res, 'success', "It's working 🙌", null, 200);
});

// Routes
app.use("/api/v2", authRoutes);
app.use("/api/v2", roleRoutes);
app.use("/api/v2", permissionRoutes);
app.use("/api/v2", assignRoutes);

export default app;