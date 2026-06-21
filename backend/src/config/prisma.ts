import { PrismaClient } from "@prisma/client";

// // Global Prisma declaration - This prevents TS errors and enables a shared Prisma Instance which resolves TS compilation errors.
// declare global { var prisma: PrismaClient | undefined; }

// // Prisma singleton creation - It prevents creating multiple Prisma clients.
// const prisma = global.prisma || new PrismaClient({ log: process.env.NODE_ENV !== "production" ? ["query", "info", "warn", "error"] : ["warn", "error"], });

// if (process.env.NODE_ENV !== "production") { global.prisma = prisma; }

// // Graceful shutdown - It ensures DB connections close cleanly. SIGINT means cltr + C, and SIGTERM means Server/Container shutdown.
// const shutdown = async (signal: string) => {
//   try {
//     console.log(`Received ${signal}. Disconnecting Prisma...`);
//     await prisma.$disconnect();
//     console.log("Prisma disconnected.");
//   } catch (err) {
//     console.error("Error disconnecting Prisma:", err);
//   } finally {
//     process.exit(0);
//   }
// };

// process.on("SIGINT", shutdown);
// process.on("SIGTERM", shutdown);

const prisma = new PrismaClient({ log: ["query", "info", "warn", "error"] });

export default prisma;