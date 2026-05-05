/**
 * src/app.js
 * ───────────
 * Express application setup.
 * This file configures all middleware and mounts the routes.
 * It does NOT start the server – that's in server.js.
 *
 * Separation of concerns:
 *  app.js   → what the app does (middleware + routes)
 *  server.js → how the app runs (port binding, graceful shutdown)
 */

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import env from "./config/env.js";
import logger from "./utils/logger.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import adminRoutes from "./routes/admin.routes.js";

// Middlewares
import errorHandler from "./middlewares/error.middleware.js";
import { globalLimiter } from "./middlewares/rateLimiter.middleware.js";

// __dirname equivalent in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ─── Security Headers ─────────────────────────────────────────────────────────
// helmet adds a bunch of security-related HTTP headers
app.use(helmet());

// ─── CORS ─────────────────────────────────────────────────────────────────────
// Allow requests from your frontend (adjust CLIENT_URL in .env)
app.use(
    cors({
        origin: env.CLIENT_URL,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    })
);

// ─── Body Parsers ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" }));          // JSON payloads
app.use(express.urlencoded({ extended: true }));    // Form-encoded data

// ─── HTTP Request Logger ──────────────────────────────────────────────────────
// Use morgan for request logging (integrated with winston)
const morganFormat = env.NODE_ENV === "production" ? "combined" : "dev";
app.use(
    morgan(morganFormat, {
        stream: { write: (message) => logger.http(message.trim()) },
    })
);

// ─── Rate Limiting ────────────────────────────────────────────────────────────
app.use(globalLimiter);

// ─── Static File Serving (Uploads) ───────────────────────────────────────────
// Uploaded avatars are served at /uploads/filename.jpg
app.use("/uploads", express.static(path.join(__dirname, "..", env.UPLOAD_DIR)));

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
    res.json({
        success: true,
        message: "API is running 🚀",
        environment: env.NODE_ENV,
        timestamp: new Date().toISOString(),
    });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((_req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found. Please check the API documentation.",
    });
});

// ─── Global Error Handler (must be last) ──────────────────────────────────────
app.use(errorHandler);

export default app;
