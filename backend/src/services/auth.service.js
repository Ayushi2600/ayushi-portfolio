/**
 * src/services/auth.service.js
 * ─────────────────────────────
 * All authentication business logic lives here.
 * Controllers are thin and simply call these service functions.
 *
 * Pattern: throw errors with a statusCode property → caught by error middleware.
 */

import prisma from "../config/db.js";
import { hashPassword, comparePassword } from "../utils/password.util.js";
import {
    signAccessToken,
    signRefreshToken,
    signShortToken,
    verifyToken,
} from "../utils/jwt.util.js";
import {
    sendVerificationEmail,
    sendPasswordResetEmail,
} from "../utils/email.util.js";

// Helper: create a typed error with HTTP status
const createError = (message, statusCode = 400) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

// ─── Signup ───────────────────────────────────────────────────────────────────

/**
 * Register a new user.
 * 1. Check email uniqueness
 * 2. Hash password
 * 3. Create user record
 * 4. Send verification email (best-effort – don't fail signup if email fails)
 */
export const signup = async ({ name, email, password }) => {
    // Check for duplicate email
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw createError("An account with that email already exists.", 409);

    // Hash the password before storing
    const hashedPassword = await hashPassword(password);

    // Create the user
    const user = await prisma.user.create({
        data: { name, email, password: hashedPassword },
        select: { id: true, name: true, email: true, role: true, createdAt: true },
    });

    // Generate email verification token and send (don't block signup on failure)
    try {
        const verifyToken = signShortToken(user.id, "verify");
        await sendVerificationEmail(email, verifyToken);
    } catch (_) {
        // Log is handled inside sendEmail – we just swallow here
    }

    return user;
};

// ─── Login ────────────────────────────────────────────────────────────────────

/**
 * Authenticate user and return access + refresh tokens.
 * Stores the refresh token in the DB so we can invalidate it on logout.
 */
export const login = async ({ email, password }) => {
    // Fetch user including password hash
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw createError("Invalid email or password.", 401);

    // Verify password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) throw createError("Invalid email or password.", 401);

    // Generate tokens
    const accessToken = signAccessToken(user.id, user.role);
    const refreshToken = signRefreshToken(user.id);

    // Store refresh token in DB (TTL: 7 days)
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await prisma.token.create({
        data: {
            token: refreshToken,
            type: "REFRESH",
            userId: user.id,
            expiresAt,
        },
    });

    return {
        accessToken,
        refreshToken,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            isVerified: user.isVerified,
        },
    };
};

// ─── Refresh Token ─────────────────────────────────────────────────────────────

/**
 * Rotate the refresh token:
 * 1. Verify the JWT and find it in DB
 * 2. Delete old token (one-time use)
 * 3. Issue new access + refresh token pair
 */
export const refreshToken = async (token) => {
    // Verify JWT integrity
    let decoded;
    try {
        decoded = verifyToken(token, "refresh");
    } catch (_) {
        throw createError("Invalid or expired refresh token.", 401);
    }

    // Find token record in DB
    const tokenRecord = await prisma.token.findUnique({ where: { token } });
    if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
        throw createError("Refresh token not found or expired. Please log in again.", 401);
    }

    // Rotate: delete old, issue new
    await prisma.token.delete({ where: { id: tokenRecord.id } });

    const user = await prisma.user.findUnique({ where: { id: decoded.sub } });
    if (!user) throw createError("User not found.", 404);

    const newAccessToken = signAccessToken(user.id, user.role);
    const newRefreshToken = signRefreshToken(user.id);

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await prisma.token.create({
        data: { token: newRefreshToken, type: "REFRESH", userId: user.id, expiresAt },
    });

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
};

// ─── Logout ───────────────────────────────────────────────────────────────────

/**
 * Invalidate the refresh token by deleting it from the DB.
 */
export const logout = async (token) => {
    if (token) {
        // Silently ignore if token doesn't exist (already logged out)
        await prisma.token.deleteMany({ where: { token } });
    }
};

// ─── Verify Email ─────────────────────────────────────────────────────────────

export const verifyEmail = async (token) => {
    let decoded;
    try {
        decoded = verifyToken(token, "access"); // verify tokens use access secret
    } catch (_) {
        throw createError("Invalid or expired verification link.", 400);
    }

    if (decoded.type !== "verify") throw createError("Invalid token type.", 400);

    await prisma.user.update({
        where: { id: decoded.sub },
        data: { isVerified: true },
    });
};

// ─── Forgot Password ──────────────────────────────────────────────────────────

/**
 * Generate a password reset token and email it.
 * Always respond with 200 even if email not found (prevent user enumeration).
 */
export const forgotPassword = async (email) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return; // Silently return – don't reveal if email exists

    // Delete any existing reset tokens for this user
    await prisma.token.deleteMany({ where: { userId: user.id, type: "RESET" } });

    const resetToken = signShortToken(user.id, "reset");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await prisma.token.create({
        data: { token: resetToken, type: "RESET", userId: user.id, expiresAt },
    });

    await sendPasswordResetEmail(email, resetToken);
};

// ─── Reset Password ───────────────────────────────────────────────────────────

export const resetPassword = async ({ token, password }) => {
    // Verify JWT
    let decoded;
    try {
        decoded = verifyToken(token, "access");
    } catch (_) {
        throw createError("Invalid or expired reset link.", 400);
    }

    if (decoded.type !== "reset") throw createError("Invalid token type.", 400);

    // Find token in DB
    const tokenRecord = await prisma.token.findUnique({ where: { token } });
    if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
        throw createError("Reset link has expired. Please request a new one.", 400);
    }

    // Hash new password and update user
    const hashedPassword = await hashPassword(password);
    await prisma.user.update({
        where: { id: decoded.sub },
        data: { password: hashedPassword },
    });

    // Invalidate the reset token (one-time use)
    await prisma.token.delete({ where: { id: tokenRecord.id } });

    // Also invalidate all refresh tokens (force re-login everywhere)
    await prisma.token.deleteMany({ where: { userId: decoded.sub, type: "REFRESH" } });
};
