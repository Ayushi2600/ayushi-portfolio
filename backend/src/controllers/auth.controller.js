/**
 * src/controllers/auth.controller.js
 * ─────────────────────────────────────
 * Thin controllers – they just call the service and send the response.
 * No business logic here; keep controllers as short as possible.
 */

import * as authService from "../services/auth.service.js";
import { sendSuccess } from "../utils/response.util.js";

// POST /api/auth/signup
export const signup = async (req, res, next) => {
    try {
        const user = await authService.signup(req.body);
        return sendSuccess(res, user, "Account created successfully! Check your email to verify.", 201);
    } catch (err) {
        next(err);
    }
};

// POST /api/auth/login
export const login = async (req, res, next) => {
    try {
        const data = await authService.login(req.body);
        return sendSuccess(res, data, "Logged in successfully.");
    } catch (err) {
        next(err);
    }
};

// POST /api/auth/logout
export const logout = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        await authService.logout(refreshToken);
        return sendSuccess(res, null, "Logged out successfully.");
    } catch (err) {
        next(err);
    }
};

// POST /api/auth/refresh-token
export const refreshToken = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(400).json({ success: false, message: "Refresh token is required." });
        }
        const tokens = await authService.refreshToken(refreshToken);
        return sendSuccess(res, tokens, "Tokens refreshed.");
    } catch (err) {
        next(err);
    }
};

// GET /api/auth/verify-email/:token
export const verifyEmail = async (req, res, next) => {
    try {
        await authService.verifyEmail(req.params.token);
        return sendSuccess(res, null, "Email verified successfully. You can now log in.");
    } catch (err) {
        next(err);
    }
};

// POST /api/auth/forgot-password
export const forgotPassword = async (req, res, next) => {
    try {
        await authService.forgotPassword(req.body.email);
        // Always respond the same way – don't reveal if email exists
        return sendSuccess(res, null, "If that email exists, a reset link has been sent.");
    } catch (err) {
        next(err);
    }
};

// POST /api/auth/reset-password
export const resetPassword = async (req, res, next) => {
    try {
        await authService.resetPassword(req.body);
        return sendSuccess(res, null, "Password reset successfully. Please log in.");
    } catch (err) {
        next(err);
    }
};
