import z from "zod";

const usernameSchema = z
  .string()
  .trim()
  .min(3, "Username must be at least 3 characters long")
  .max(20, "Username must be at most 20 characters long")
  .regex(
    /^[a-zA-Z0-9_]+$/,
    "Username can only contain letters, numbers and underscores",
  )
  .refine(
    (value) => !/^\d+$/.test(value),
    "Username cannot contain only numbers",
  );

const emailSchema = z
  .string()
  .trim()
  .email("Invalid email address")
  .max(254, "Email must be at most 254 characters long")
  .toLowerCase();

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(32, "Password must be at most 32 characters long")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(
    /[^a-zA-Z0-9]/,
    "Password must contain at least one special character",
  );

export const registerValidator = z.object({
  username: usernameSchema,
  email: emailSchema,
  password: passwordSchema,
});

export const loginUserValidator = z.object({
  ["username" || "email"]: z
    .string()
    .trim()
    .refine(
      (value) => {
        const isEmail = emailSchema.safeParse(value).success;
        const isUsername = usernameSchema.safeParse(value).success;

        return isEmail || isUsername;
      },
      {
        message: "Enter a valid email address or username",
      },
    ),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(32, "Password must be at most 32 characters long"),
});
