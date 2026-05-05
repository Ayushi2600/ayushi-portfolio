/**
 * src/utils/jwt.util.js
 * ──────────────────────
 * Helpers for creating and verifying JSON Web Tokens.
 *
 * We use TWO separate tokens:
 *  - Access Token  (short-lived, ~15 min) → sent in Authorization header
 *  - Refresh Token (long-lived, ~7 days)  → stored in DB, used to issue new access tokens
 */

import jwt from "jsonwebtoken";
import env from "../config/env.js";

/**
 * Sign an access token.
 * @param {string} userId
 * @param {string} role - "USER" | "ADMIN"
 * @returns {string} signed JWT
 */
export const signAccessToken = (userId, role) => {
    return jwt.sign(
        { sub: userId, role },                  // payload
        env.JWT_ACCESS_SECRET,
        { expiresIn: env.JWT_ACCESS_EXPIRES_IN }
    );
};

/**
 * Sign a refresh token.
 * @param {string} userId
 * @returns {string} signed JWT
 */
export const signRefreshToken = (userId) => {
    return jwt.sign(
        { sub: userId },
        env.JWT_REFRESH_SECRET,
        { expiresIn: env.JWT_REFRESH_EXPIRES_IN }
    );
};

/**
 * Sign a short-lived token (password reset / email verify).
 * @param {string} userId
 * @param {"reset"|"verify"} type
 * @returns {string} signed JWT
 */
export const signShortToken = (userId, type) => {
    const expiresIn =
        type === "reset" ? env.JWT_RESET_EXPIRES_IN : env.JWT_VERIFY_EXPIRES_IN;

    return jwt.sign({ sub: userId, type }, env.JWT_ACCESS_SECRET, { expiresIn });
};

/**
 * Verify any token using the given secret.
 * Throws if expired or invalid.
 * @param {string} token
 * @param {"access"|"refresh"} type
 * @returns {object} decoded payload
 */
export const verifyToken = (token, type = "access") => {
    const secret =
        type === "refresh" ? env.JWT_REFRESH_SECRET : env.JWT_ACCESS_SECRET;
    return jwt.verify(token, secret);
};
