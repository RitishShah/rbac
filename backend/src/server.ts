import { createServer } from "http";
import app from "./app.js";
import "dotenv/config";

// Handling Uncaught Exception
process.on("uncaughtException", (err) => {
    console.log(`Shutting Down Server for Handling Uncaught Exception : ${err.message}`);
});

const PORT: number = Number(process.env.PORT) || 7000;
// const HOST: string = process.env.HOST ?? 'localhost';

const server = createServer(app);

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on PORT ${PORT}`);
});

// Unhandled Promise Rejection
process.on("unhandledRejection", (err: unknown) => {
    if (err instanceof Error) {
        console.log(`Shutting Down Server due to: ${err.message}`);
    } else {
        console.log("Shutting Down Server due to an unknown error:", err);
    }
    server.close(() => { process.exit(1); });
});