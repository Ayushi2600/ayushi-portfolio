/**
 * src/config/env.js
 * ─────────────────
 * Loads and validates required environment variables at startup.
 * The app crashes immediately if any critical variable is missing,
 * which is much better than failing at runtime with a cryptic error.
 */

import dotenv from "dotenv";
dotenv.config();

// Helper: throw if a variable is missing
function required(name) {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required environment variable: ${name}`);
    return value;
}

const env = {
    // Server
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || "development",

    // Database
    DATABASE_URL: required("DATABASE_URL"),

    // JWT
    JWT_ACCESS_SECRET: required("JWT_ACCESS_SECRET"),
    JWT_REFRESH_SECRET: required("JWT_REFRESH_SECRET"),
    JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
    JWT_RESET_EXPIRES_IN: process.env.JWT_RESET_EXPIRES_IN || "1h",
    JWT_VERIFY_EXPIRES_IN: process.env.JWT_VERIFY_EXPIRES_IN || "24h",

    // Client
    CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",

    // Email (optional – only required if you want email features)
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: parseInt(process.env.SMTP_PORT || "587"),
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    EMAIL_FROM: process.env.EMAIL_FROM || "Portfolio API <noreply@example.com>",

    // File upload
    UPLOAD_DIR: process.env.UPLOAD_DIR || "uploads",
    MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || "2097152"), // 2 MB
};

export default env;
