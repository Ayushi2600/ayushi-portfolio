/**
 * src/middlewares/upload.middleware.js
 * ──────────────────────────────────────
 * Multer configuration for avatar/profile image uploads.
 * Files are stored on disk in the `uploads/` directory.
 * Only JPEG, JPG, and PNG are allowed; max size is set from env.
 */

import multer from "multer";
import path from "path";
import crypto from "crypto";
import env from "../config/env.js";

// Where to save files
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, env.UPLOAD_DIR); // e.g. "uploads/"
    },
    filename: (_req, file, cb) => {
        // Use a random hex string + original extension to avoid filename collisions
        const uniqueName = `${crypto.randomBytes(16).toString("hex")}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    },
});

// Only allow image files
const fileFilter = (_req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPEG, PNG, and WebP images are allowed."), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: env.MAX_FILE_SIZE }, // default 2 MB
});

export default upload;
