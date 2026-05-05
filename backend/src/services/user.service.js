/**
 * src/services/user.service.js
 * ─────────────────────────────
 * User management business logic.
 * Handles profile read/update, avatar, and admin operations.
 */

import prisma from "../config/db.js";

// Helper: create a typed error with HTTP status
const createError = (message, statusCode = 400) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

// Fields we ALWAYS exclude from responses (never leak the password)
const safeUserSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    avatar: true,
    isVerified: true,
    createdAt: true,
    updatedAt: true,
};

// ─── Get Profile ──────────────────────────────────────────────────────────────

/**
 * Fetch the logged-in user's profile (no password).
 */
export const getProfile = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: safeUserSelect,
    });
    if (!user) throw createError("User not found.", 404);
    return user;
};

// ─── Update Profile ───────────────────────────────────────────────────────────

/**
 * Update allowed profile fields (name).
 * Email and password are intentionally excluded – need separate flows.
 */
export const updateProfile = async (userId, data) => {
    // Only allow whitelisted fields
    const { name } = data;
    const updateData = {};
    if (name !== undefined) updateData.name = name;

    const user = await prisma.user.update({
        where: { id: userId },
        data: updateData,
        select: safeUserSelect,
    });
    return user;
};

// ─── Update Avatar ────────────────────────────────────────────────────────────

/**
 * Save avatar filename to the user's record.
 * Multer has already saved the file to disk before this is called.
 */
export const updateAvatar = async (userId, filename) => {
    const user = await prisma.user.update({
        where: { id: userId },
        data: { avatar: filename },
        select: safeUserSelect,
    });
    return user;
};

// ─── Admin: List All Users ────────────────────────────────────────────────────

/**
 * Return all users (admin only). Paginated.
 * @param {number} page - page number (1-indexed)
 * @param {number} limit - records per page
 */
export const getAllUsers = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
        prisma.user.findMany({
            select: safeUserSelect,
            orderBy: { createdAt: "desc" },
            skip,
            take: limit,
        }),
        prisma.user.count(),
    ]);

    return {
        users,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// ─── Admin: Delete User ───────────────────────────────────────────────────────

/**
 * Hard-delete a user and all their tokens (cascade handles tokens via schema).
 */
export const deleteUser = async (userId) => {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw createError("User not found.", 404);

    await prisma.user.delete({ where: { id: userId } });
};
