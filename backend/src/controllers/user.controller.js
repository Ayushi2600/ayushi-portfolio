/**
 * src/controllers/user.controller.js
 * ─────────────────────────────────────
 * Handles user profile and admin user management endpoints.
 * All business logic is in user.service.js.
 */

import * as userService from "../services/user.service.js";
import { sendSuccess } from "../utils/response.util.js";

// GET /api/users/me
export const getProfile = async (req, res, next) => {
    try {
        const user = await userService.getProfile(req.user.id);
        return sendSuccess(res, user, "Profile fetched successfully.");
    } catch (err) {
        next(err);
    }
};

// PUT /api/users/me
export const updateProfile = async (req, res, next) => {
    try {
        const user = await userService.updateProfile(req.user.id, req.body);
        return sendSuccess(res, user, "Profile updated successfully.");
    } catch (err) {
        next(err);
    }
};

// POST /api/users/me/avatar
// Multer adds the uploaded file to req.file
export const uploadAvatar = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "No file uploaded." });
        }

        // Store just the filename (relative path) in the DB
        const filename = req.file.filename;
        const user = await userService.updateAvatar(req.user.id, filename);

        return sendSuccess(res, user, "Avatar updated successfully.");
    } catch (err) {
        next(err);
    }
};

// ─── Admin controllers ────────────────────────────────────────────────────────

// GET /api/admin/users?page=1&limit=10
export const getAllUsers = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const result = await userService.getAllUsers(page, limit);
        return sendSuccess(res, result, "Users fetched successfully.");
    } catch (err) {
        next(err);
    }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res, next) => {
    try {
        // Prevent admin from deleting themselves
        if (req.params.id === req.user.id) {
            return res.status(400).json({ success: false, message: "You cannot delete your own account." });
        }

        await userService.deleteUser(req.params.id);
        return sendSuccess(res, null, "User deleted successfully.");
    } catch (err) {
        next(err);
    }
};
