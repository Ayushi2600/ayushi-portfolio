/**
 * server.js
 * ──────────
 * Application entry point.
 * Starts the HTTP server and handles graceful shutdown.
 *
 * Graceful shutdown means:
 *  - Stop accepting new connections
 *  - Wait for in-flight requests to finish
 *  - Close the DB connection cleanly
 *
 * Run with:
 *   npm run dev     (development – nodemon auto-restart)
 *   npm start       (production)
 */

import app from "./src/app.js";
import prisma from "./src/config/db.js";
import env from "./src/config/env.js";
import logger from "./src/utils/logger.js";
import fs from "fs";

// Create uploads/ and logs/ directories if they don't exist
["uploads", "logs"].forEach((dir) => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Start the server
const server = app.listen(env.PORT, () => {
    logger.info(`🚀 Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
    logger.info(`📖 Health check: http://localhost:${env.PORT}/api/health`);
});

// ─── Graceful Shutdown ─────────────────────────────────────────────────────────

const shutdown = async (signal) => {
    logger.warn(`${signal} received. Shutting down gracefully...`);

    // Stop accepting new requests
    server.close(async () => {
        logger.info("HTTP server closed.");

        // Disconnect from the database
        await prisma.$disconnect();
        logger.info("Database connection closed.");

        process.exit(0);
    });

    // Force exit after 10s if graceful shutdown takes too long
    setTimeout(() => {
        logger.error("Forced shutdown after timeout.");
        process.exit(1);
    }, 10_000);
};

process.on("SIGTERM", () => shutdown("SIGTERM")); // kill command
process.on("SIGINT", () => shutdown("SIGINT"));   // Ctrl+C

// Handle unhandled promise rejections (crash loudly in development)
process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled Rejection:", reason);
    if (env.NODE_ENV === "production") shutdown("unhandledRejection");
});
