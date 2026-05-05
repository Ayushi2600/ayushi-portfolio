/**
 * src/middlewares/error.middleware.js
 * ─────────────────────────────────────
 * Global error-handling middleware (must have 4 parameters for Express to
 * recognise it as an error handler).
 *
 * Handles:
 *  - Prisma known errors (unique constraint, record not found)
 *  - JWT errors
 *  - Validation errors
 *  - Generic / unexpected errors
 *
 * Usage: mount LAST in app.js after all routes.
 *   app.use(errorHandler);
 */

import { Prisma } from "@prisma/client";
import logger from "../utils/logger.js";
import env from "../config/env.js";

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    logger.error(`${req.method} ${req.url} → ${err.message}`, {
        stack: err.stack,
    });

    // ── Prisma errors ────────────────────────────────────────────────────────────

    // Unique constraint violated (e.g. duplicate email)
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2002") {
            const field = err.meta?.target?.[0] || "field";
            return res.status(409).json({
                success: false,
                message: `A record with that ${field} already exists.`,
            });
        }
        // Record not found
        if (err.code === "P2025") {
            return res.status(404).json({
                success: false,
                message: "The requested resource was not found.",
            });
        }
    }

    // ── JWT errors ───────────────────────────────────────────────────────────────
    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({ success: false, message: "Invalid token." });
    }
    if (err.name === "TokenExpiredError") {
        return res.status(401).json({ success: false, message: "Token has expired." });
    }

    // ── Custom operational errors ─────────────────────────────────────────────────
    // Any error thrown with a statusCode property (our own AppError)
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }

    // ── Fallback – unexpected server error ────────────────────────────────────────
    return res.status(500).json({
        success: false,
        message: "An unexpected error occurred. Please try again later.",
        // Only expose stack trace in development
        ...(env.NODE_ENV === "development" && { stack: err.stack }),
    });
};

export default errorHandler;
