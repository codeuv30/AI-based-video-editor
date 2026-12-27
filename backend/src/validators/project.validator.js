import zod from "zod";

export const projectValidator = zod.strictObject({
  name: zod
    .string()
    .trim()
    .min(1, "Project name is required.")
    .max(100, "Project name must not exceed 100 characters."),

  resolution: zod.enum(["720p", "1080p", "4K"]),

  fps: zod.union([zod.literal(24), zod.literal(30), zod.literal(60)]),

  aspectRatio: zod.enum(["16:9", "9:16", "1:1", "4:5"]),
});

export const nameValidator = zod.object({
  name: zod
    .string()
    .trim()
    .min(1, "Project name is required.")
    .max(100, "Project name must not exceed 100 characters."),
});

export const resolutionValidator = zod.object({
  resolution: zod.enum(["720p", "1080p", "4K"]),
});

export const fpsValidator = zod.object({
  fps: zod.union([zod.literal(24), zod.literal(30), zod.literal(60)]),
});

export const aspectRatioValidator = zod.object({
  aspectRatio: zod.enum(["16:9", "9:16", "1:1", "4:5"]),
});