/**
 * src/utils/email.util.js
 * ────────────────────────
 * Nodemailer-based email sender.
 * Supports HTML emails for verification and password reset.
 *
 * To use: fill in SMTP_* variables in your .env file.
 * Gmail tip: use an App Password (not your account password) with 2FA enabled.
 */

import nodemailer from "nodemailer";
import env from "../config/env.js";
import logger from "./logger.js";

// Create a reusable transporter object
const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465, // true for 465 (SSL), false for 587 (TLS)
    auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
    },
});

/**
 * Send an email.
 * @param {{ to: string, subject: string, html: string }} options
 */
export const sendEmail = async ({ to, subject, html }) => {
    try {
        const info = await transporter.sendMail({
            from: env.EMAIL_FROM,
            to,
            subject,
            html,
        });
        logger.info(`Email sent to ${to} – MessageId: ${info.messageId}`);
        return info;
    } catch (error) {
        logger.error(`Failed to send email to ${to}: ${error.message}`);
        throw new Error("Email sending failed. Please try again later.");
    }
};

// ─── Email Templates ──────────────────────────────────────────────────────────

/**
 * Send email verification link.
 * @param {string} to - recipient email
 * @param {string} token - verification JWT
 */
export const sendVerificationEmail = async (to, token) => {
    const verifyUrl = `${env.CLIENT_URL}/verify-email?token=${token}`;
    await sendEmail({
        to,
        subject: "Verify Your Email Address",
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #4f46e5;">Welcome! Please verify your email</h2>
        <p>Click the button below to verify your email address. This link expires in 24 hours.</p>
        <a href="${verifyUrl}"
           style="display:inline-block;padding:12px 24px;background:#4f46e5;color:#fff;
                  text-decoration:none;border-radius:6px;margin:16px 0;">
          Verify Email
        </a>
        <p style="color:#666;font-size:12px;">If you didn't create an account, ignore this email.</p>
      </div>
    `,
    });
};

/**
 * Send password reset link.
 * @param {string} to - recipient email
 * @param {string} token - reset JWT
 */
export const sendPasswordResetEmail = async (to, token) => {
    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${token}`;
    await sendEmail({
        to,
        subject: "Reset Your Password",
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #4f46e5;">Password Reset Request</h2>
        <p>Click the button below to reset your password. This link expires in 1 hour.</p>
        <a href="${resetUrl}"
           style="display:inline-block;padding:12px 24px;background:#4f46e5;color:#fff;
                  text-decoration:none;border-radius:6px;margin:16px 0;">
          Reset Password
        </a>
        <p style="color:#666;font-size:12px;">If you didn't request a password reset, ignore this email.</p>
      </div>
    `,
    });
};
