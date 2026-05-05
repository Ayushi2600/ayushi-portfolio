/**
 * src/routes/admin.routes.js
 * ───────────────────────────
 * Admin-only routes – protected by JWT auth AND role guard.
 * Only users with role "ADMIN" can access these.
 */

import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = Router();

// All admin routes require: 1) valid JWT, 2) ADMIN role
router.use(authenticate, authorizeRoles("ADMIN"));

router.get("/users", userController.getAllUsers);   // GET  /api/admin/users?page=1&limit=10
router.delete("/users/:id", userController.deleteUser);   // DELETE /api/admin/users/:id

export default router;
