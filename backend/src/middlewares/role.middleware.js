/**
 * src/middlewares/role.middleware.js
 * ────────────────────────────────────
 * Role-based access control middleware.
 * Use AFTER authenticate – req.user must already be set.
 *
 * Usage (restrict to admin only):
 *   router.get("/admin/users", authenticate, authorizeRoles("ADMIN"), handler)
 *
 * Usage (allow both roles):
 *   router.get("/data", authenticate, authorizeRoles("ADMIN", "USER"), handler)
 */

import { sendError } from "../utils/response.util.js";

/**
 * Factory function that returns a middleware checking the user's role.
 * @param {...string} roles - allowed roles, e.g. "ADMIN", "USER"
 */
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        // req.user is set by the authenticate middleware
        if (!req.user || !roles.includes(req.user.role)) {
            return sendError(
                res,
                "You do not have permission to perform this action.",
                403   // 403 Forbidden (not 401 – the user IS authenticated, just not authorized)
            );
        }
        next();
    };
};

export default authorizeRoles;
