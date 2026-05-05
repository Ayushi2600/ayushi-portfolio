/**
 * src/middlewares/rateLimiter.middleware.js
 * ──────────────────────────────────────────
 * Rate limiting to protect against brute-force and DDoS attacks.
 * Uses express-rate-limit (no Redis required – in-memory store is fine for dev).
 *
 * Two limiters:
 *  - authLimiter   → strict (10 req / 15 min) for auth endpoints
 *  - globalLimiter → relaxed (100 req / 15 min) for all other routes
 */

import rateLimit from "express-rate-limit";

/**
 * Strict limiter for authentication routes (prevent brute-force).
 */
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10,                   // max 10 requests per window per IP
    standardHeaders: true,     // Return RateLimit-* headers
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests from this IP. Please try again after 15 minutes.",
    },
});

/**
 * General limiter applied globally to all routes.
 */
export const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,                  // max 100 requests per window per IP
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please slow down.",
    },
});
