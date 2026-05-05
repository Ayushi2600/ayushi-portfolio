/**
 * src/schemas/user.schema.js
 * ───────────────────────────
 * Zod schemas for user profile update endpoints.
 */

import { z } from "zod";

// ─── Update Profile ───────────────────────────────────────────────────────────
// All fields are optional – user updates only what they want to change
export const updateProfileSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(50, "Name must be at most 50 characters")
        .trim()
        .optional(),

    // Avatar is handled separately via file upload, not here
}).strict(); // .strict() rejects unknown fields for safety
