/**
 * src/utils/response.util.js
 * ───────────────────────────
 * Standardises every API response so the frontend always gets
 * the same JSON shape – makes client-side handling trivial.
 *
 * Success shape:
 *   { success: true, message, data }
 *
 * Error shape:
 *   { success: false, message, errors? }
 */

/**
 * Send a successful response.
 * @param {import("express").Response} res
 * @param {*} data - payload to send (object / array)
 * @param {string} message - human-readable success message
 * @param {number} statusCode - HTTP status code (default 200)
 */
export const sendSuccess = (res, data = null, message = "Success", statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    });
};

/**
 * Send an error response.
 * @param {import("express").Response} res
 * @param {string} message - human-readable error message
 * @param {number} statusCode - HTTP status code (default 500)
 * @param {*} errors - optional field-level validation errors
 */
export const sendError = (res, message = "Something went wrong", statusCode = 500, errors = null) => {
    const body = { success: false, message };
    if (errors) body.errors = errors;
    return res.status(statusCode).json(body);
};
