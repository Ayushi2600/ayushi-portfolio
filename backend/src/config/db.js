/**
 * src/config/db.js
 * ─────────────────
 * Exports a SINGLE Prisma client instance shared across the whole app.
 * Creating multiple instances (one per file) would exhaust your DB connections.
 */

import { PrismaClient } from "@prisma/client";
import env from "./env.js";

// Log DB queries in development for easier debugging
const prisma = new PrismaClient({
    log: env.NODE_ENV === "development" ? ["query", "warn", "error"] : ["error"],
});

export default prisma;
