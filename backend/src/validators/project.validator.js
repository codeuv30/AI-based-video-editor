
import z from "zod";

// -----------------------------------------
// PROJECT VALIDATORS
// -----------------------------------------

export const projectValidator = z.strictObject({
  name: z
    .string()
    .trim()
    .min(1, "Project name is required.")
    .max(100, "Project name must not exceed 100 characters."),

  resolution: z.enum(["720p", "1080p", "4K"]),

  fps: z.union([z.literal(24), z.literal(30), z.literal(60)]),

  aspectRatio: z.enum(["16:9", "9:16", "1:1", "4:5"]),
});

export const nameValidator = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Project name is required.")
    .max(100, "Project name must not exceed 100 characters."),
});

export const resolutionValidator = z.object({
  resolution: z.enum(["720p", "1080p", "4K"]),
});

export const fpsValidator = z.object({
  fps: z.union([z.literal(24), z.literal(30), z.literal(60)]),
});

export const aspectRatioValidator = z.object({
  aspectRatio: z.enum(["16:9", "9:16", "1:1", "4:5"]),
});


// -----------------------------------------
// COMMON VALIDATORS
// -----------------------------------------

const objectIdValidator = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid Asset ID");


// -----------------------------------------
// TRANSFORM VALIDATORS
// -----------------------------------------

const transformValidator = z.strictObject({
  x: z.number().finite().default(0),

  y: z.number().finite().default(0),

  width: z.number().finite().positive(),

  height: z.number().finite().positive(),

  rotation: z.number().finite().default(0),

  opacity: z.number().finite().min(0).max(1).default(1),
});

const transformUpdateValidator = z
  .strictObject({
    x: z.number().finite().optional(),

    y: z.number().finite().optional(),

    width: z.number().finite().positive().optional(),

    height: z.number().finite().positive().optional(),

    rotation: z.number().finite().optional(),

    opacity: z.number().finite().min(0).max(1).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one transform field.",
  });


// -----------------------------------------
// TYPOGRAPHY VALIDATORS
// -----------------------------------------

const typographyShape = {
  fontFamily: z.string().trim().min(1).optional(),

  fontSize: z.number().finite().positive().optional(),

  fontWeight: z.string().trim().min(1).optional(),

  fontStyle: z.string().trim().min(1).optional(),

  color: z.string().trim().min(1).optional(),

  textAlign: z.string().trim().min(1).optional(),

  lineHeight: z.number().finite().positive().optional(),

  letterSpacing: z.number().finite().optional(),

  textDecoration: z.string().trim().min(1).optional(),

  textTransform: z.string().trim().min(1).optional(),
};

const styleValidator = z.strictObject(typographyShape);

const styleUpdateValidator = z
  .strictObject(typographyShape)
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one typography field.",
  });


// -----------------------------------------
// TEXT BACKGROUND VALIDATORS
// -----------------------------------------

const backgroundShape = {
  enabled: z.boolean().default(false),

  color: z.string().trim().min(1).default("#000000"),

  opacity: z.number().finite().min(0).max(1).default(1),

  padding: z.number().finite().min(0).default(0),

  borderRadius: z.number().finite().min(0).default(0),
};

const backgroundValidator = z.strictObject(backgroundShape);

const backgroundUpdateValidator = z
  .strictObject({
    enabled: z.boolean().optional(),

    color: z.string().trim().min(1).optional(),

    opacity: z.number().finite().min(0).max(1).optional(),

    padding: z.number().finite().min(0).optional(),

    borderRadius: z.number().finite().min(0).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one background field.",
  });


// -----------------------------------------
// CREATE MEDIA CLIP VALIDATOR
// -----------------------------------------

const mediaClipValidator = z
  .strictObject({
    kind: z.literal("media"),

    assetId: objectIdValidator,

    timelineStart: z.number().finite().min(0),

    // Supplied by frontend for images.
    // Calculated by backend for videos and audio.
    duration: z.number().finite().positive().optional(),

    // Used by images and videos, not audio.
    transform: transformValidator.optional(),

    // Used by videos and audio, not images.
    sourceStart: z.number().finite().min(0).default(0),

    sourceEnd: z.number().finite().positive().optional(),

    playbackRate: z.number().finite().min(0.1).max(16).default(1),
  })
  .refine(
    (data) =>
      data.sourceEnd === undefined ||
      data.sourceEnd > data.sourceStart,
    {
      message: "Source End must be greater than Source Start.",
      path: ["sourceEnd"],
    },
  );


// -----------------------------------------
// CREATE TEXT CLIP VALIDATOR
// -----------------------------------------

const textClipValidator = z.strictObject({
  kind: z.literal("text"),

  content: z.string().trim().min(1, "Text content is required."),

  duration: z.number().finite().positive(),

  timelineStart: z.number().finite().min(0),

  transform: transformValidator,

  style: styleValidator.optional(),

  background: backgroundValidator.optional(),
});


// -----------------------------------------
// CREATE CLIP VALIDATOR
// -----------------------------------------

export const createClipValidator = z.discriminatedUnion("kind", [
  mediaClipValidator,
  textClipValidator,
]);


// -----------------------------------------
// UPDATE CLIP VALIDATOR
// -----------------------------------------

export const updateClipValidator = z
  .strictObject({
    // Text content
    content: z.string().trim().min(1).optional(),

    // Typography
    style: styleUpdateValidator.optional(),

    // Position, size, rotation and opacity
    transform: transformUpdateValidator.optional(),

    // Text background
    background: backgroundUpdateValidator.optional(),

    // Common timeline property
    timelineStart: z.number().finite().min(0).optional(),

    // Used by text and image clips
    duration: z.number().finite().positive().optional(),

    // Used by video and audio clips
    sourceStart: z.number().finite().min(0).optional(),

    sourceEnd: z.number().finite().positive().optional(),

    playbackRate: z.number().finite().min(0.1).max(16).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update.",
  })
  .refine(
    (data) =>
      data.sourceStart === undefined ||
      data.sourceEnd === undefined ||
      data.sourceEnd > data.sourceStart,
    {
      message: "Source End must be greater than Source Start.",
      path: ["sourceEnd"],
    },
  );


// -----------------------------------------
// EDITABLE FIELDS BY CLIP TYPE
// -----------------------------------------

export const textClipEditableFields = [
  "content",
  "style",
  "transform",
  "background",
  "timelineStart",
  "duration",
];

export const imageClipEditableFields = [
  "transform",
  "timelineStart",
  "duration",
];

export const videoClipEditableFields = [
  "transform",
  "timelineStart",
  "sourceStart",
  "sourceEnd",
  "playbackRate",
];

export const audioClipEditableFields = [
  "timelineStart",
  "sourceStart",
  "sourceEnd",
  "playbackRate",
];


// -----------------------------------------
// INDIVIDUAL TYPOGRAPHY VALIDATORS
// Kept for compatibility with existing imports.
// -----------------------------------------

export const fontFamilyValidator = z.strictObject({
  fontFamily: typographyShape.fontFamily,
});

export const fontSizeValidator = z.strictObject({
  fontSize: typographyShape.fontSize,
});

export const fontWeightValidator = z.strictObject({
  fontWeight: typographyShape.fontWeight,
});

export const fontStyleValidator = z.strictObject({
  fontStyle: typographyShape.fontStyle,
});

export const colorValidator = z.strictObject({
  color: typographyShape.color,
});

export const textAlignValidator = z.strictObject({
  textAlign: typographyShape.textAlign,
});

export const lineHeightValidator = z.strictObject({
  lineHeight: typographyShape.lineHeight,
});

export const letterSpacingValidator = z.strictObject({
  letterSpacing: typographyShape.letterSpacing,
});

export const textDecorationValidator = z.strictObject({
  textDecoration: typographyShape.textDecoration,
});

export const textTransformValidator = z.strictObject({
  textTransform: typographyShape.textTransform,
});

export const styleFieldValidators = [
  fontFamilyValidator,
  fontSizeValidator,
  fontWeightValidator,
  fontStyleValidator,
  colorValidator,
  textAlignValidator,
  lineHeightValidator,
  letterSpacingValidator,
  textDecorationValidator,
  textTransformValidator,
];
