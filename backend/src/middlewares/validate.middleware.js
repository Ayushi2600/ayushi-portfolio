/**
 * src/middlewares/validate.middleware.js
 * ────────────────────────────────────────
 * Zod-based request body validation middleware.
 * Pass a Zod schema and it validates req.body before reaching the controller.
 * Returns a 400 with structured field errors if validation fails.
 *
 * Usage:
 *   import { validate } from "../middlewares/validate.middleware.js";
 *   import { signupSchema } from "../schemas/auth.schema.js";
 *   router.post("/signup", validate(signupSchema), authController.signup);
 */

import { ZodError } from "zod";
import { sendError } from "../utils/response.util.js";

/**
 * Factory: returns an Express middleware that validates req.body against schema.
 * @param {import("zod").ZodSchema} schema - Zod schema to validate against
 */
export const validate = (schema) => {
    return (req, res, next) => {
        try {
            // parse() throws a ZodError if validation fails
            // It also strips unknown fields (safe defaults)
            req.body = schema.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                // Format Zod errors into a clean { field: message } map
                const errors = {};
                error.errors.forEach((err) => {
                    const field = err.path.join(".");
                    errors[field] = err.message;
                });
                return sendError(res, "Validation failed", 400, errors);
            }
            next(error); // Unexpected error → pass to global error handler
        }
    };
};
