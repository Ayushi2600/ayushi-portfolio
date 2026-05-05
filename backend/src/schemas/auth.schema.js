/**
 * src/schemas/auth.schema.js
 * ───────────────────────────
 * Zod validation schemas for authentication endpoints.
 * These are passed to the validate() middleware.
 */

import { z } from "zod";

// ─── Signup ───────────────────────────────────────────────────────────────────
export const signupSchema = z.object({
    name: z
        .string({ required_error: "Name is required" })
        .min(2, "Name must be at least 2 characters")
        .max(50, "Name must be at most 50 characters")
        .trim(),

    email: z
        .string({ required_error: "Email is required" })
        .email("Please provide a valid email address")
        .toLowerCase()
        .trim(),

    password: z
        .string({ required_error: "Password is required" })
        .min(8, "Password must be at least 8 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Password must contain at least one uppercase letter, one lowercase letter, and one number"
        ),
});

// ─── Login ────────────────────────────────────────────────────────────────────
export const loginSchema = z.object({
    email: z
        .string({ required_error: "Email is required" })
        .email("Please provide a valid email address")
        .toLowerCase()
        .trim(),

    password: z.string({ required_error: "Password is required" }),
});

// ─── Forgot Password ──────────────────────────────────────────────────────────
export const forgotPasswordSchema = z.object({
    email: z
        .string({ required_error: "Email is required" })
        .email("Please provide a valid email address")
        .toLowerCase()
        .trim(),
});

// ─── Reset Password ───────────────────────────────────────────────────────────
export const resetPasswordSchema = z.object({
    token: z.string({ required_error: "Reset token is required" }),
    password: z
        .string({ required_error: "New password is required" })
        .min(8, "Password must be at least 8 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Password must contain an uppercase letter, a lowercase letter, and a number"
        ),
});
