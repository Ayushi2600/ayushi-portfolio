/**
 * src/utils/logger.js
 * ────────────────────
 * Winston-based logger.
 * - In development → pretty colored output in the console.
 * - In production  → structured JSON logs written to files in ./logs/
 *
 * Usage:
 *   import logger from "../utils/logger.js";
 *   logger.info("Server started");
 *   logger.error("Something went wrong", { error });
 */

import winston from "winston";
import env from "../config/env.js";

const { combine, timestamp, printf, colorize, errors } = winston.format;

// Human-readable format for development
const devFormat = combine(
    colorize(),
    timestamp({ format: "HH:mm:ss" }),
    errors({ stack: true }),
    printf(({ level, message, timestamp, stack }) => {
        return stack
            ? `${timestamp} [${level}]: ${message}\n${stack}`
            : `${timestamp} [${level}]: ${message}`;
    })
);

// Structured JSON format for production (easy to parse with log aggregators)
const prodFormat = combine(
    timestamp(),
    errors({ stack: true }),
    winston.format.json()
);

const transports = [new winston.transports.Console()];

// Write to files in production
if (env.NODE_ENV === "production") {
    transports.push(
        new winston.transports.File({ filename: "logs/error.log", level: "error" }),
        new winston.transports.File({ filename: "logs/combined.log" })
    );
}

const logger = winston.createLogger({
    level: env.NODE_ENV === "production" ? "warn" : "debug",
    format: env.NODE_ENV === "production" ? prodFormat : devFormat,
    transports,
});

export default logger;
