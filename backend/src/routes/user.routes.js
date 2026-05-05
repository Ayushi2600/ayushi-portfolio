/**
 * src/routes/user.routes.js
 * ──────────────────────────
 * User profile routes – all protected by JWT authentication.
 */

import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import upload from "../middlewares/upload.middleware.js";
import { updateProfileSchema } from "../schemas/user.schema.js";

const router = Router();

// All routes below require a valid access token
router.use(authenticate);

router.get("/me", userController.getProfile);
router.put("/me", validate(updateProfileSchema), userController.updateProfile);
router.post("/me/avatar", upload.single("avatar"), userController.uploadAvatar);

export default router;
