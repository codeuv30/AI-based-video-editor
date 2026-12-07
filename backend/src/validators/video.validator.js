import { z as zod } from "zod";

export const videoValidator = zod.strictObject({
    filename: zod
        .string()
        .trim()
        .min(1, "File name is required.")
        .max(255, "File name must not exceed 255 characters."),

    extname: zod
        .string()
        .trim()
        .min(1, "Extension name is required.")
        .regex(/^\.[a-zA-Z0-9]+$/, "Invalid file extension.")
        .refine(
            (ext) => [".mp4", ".mov", ".webm", ".mkv"].includes(ext.toLowerCase()),
            "Unsupported video extension."
        ),

    fileUrl: zod
        .string()
        .trim()
        .min(1, "File URL is required.")
        .url("Invalid file URL.")
        .refine(
            (url) => url.startsWith("https://"),
            "File URL must use HTTPS."
        ),

    userId: zod
        .string()
        .trim()
        .min(1, "User ID is required.")
        .refine(
            (id) => /^[a-f\d]{24}$/i.test(id),
            "Invalid MongoDB ObjectId."
        )
});