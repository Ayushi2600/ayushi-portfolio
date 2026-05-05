/**
 * src/middlewares/auth.middleware.js
 * ────────────────────────────────────
 * Protects routes by verifying the JWT access token sent in the
 * "Authorization: Bearer <token>" header.
 *
 * If valid → attaches { id, role } to req.user and calls next().
 * If invalid / missing → returns 401 Unauthorized.
 */

import { verifyToken } from "../utils/jwt.util.js";
import { sendError } from "../utils/response.util.js";

const authenticate = (req, res, next) => {
    try {
        // 1. Extract the token from the Authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return sendError(res, "Access token is missing or malformed", 401);
        }

        const token = authHeader.split(" ")[1]; // "Bearer <token>" → "<token>"

        // 2. Verify the token (throws if expired or invalid)
        const decoded = verifyToken(token, "access");

        // 3. Attach user info to the request so downstream handlers can use it
        req.user = {
            id: decoded.sub,
            role: decoded.role,
        };

        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return sendError(res, "Access token has expired. Please log in again.", 401);
        }
        return sendError(res, "Invalid access token.", 401);
    }
};

export default authenticate;
