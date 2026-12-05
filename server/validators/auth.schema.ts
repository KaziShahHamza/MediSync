// server/validators/auth.schema.ts

// Defines Zod request validation schemas for authentication and password endpoints.
// Enforces email normalization, password strength, and 6-digit OTP format rules.

import { z } from "zod";

import { emailSchema, requiredText } from "./common.js";

const usernameSchema = requiredText(
  254,
  "Username is required.",
  "Username cannot exceed 254 characters.",
);

const passwordSchema = z
  .string()
  .min(8, { message: "Password must be at least 8 characters long." })
  .max(128, { message: "Password cannot exceed 128 characters." });

const normalizedEmailSchema = emailSchema
  .min(1, { message: "Email is required." })
  .transform((value) => value.toLowerCase());

const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, { message: "Reset code must be a 6-digit number." });

export const signupSchema = z.strictObject({
  name: requiredText(
    50,
    "Name is required.",
    "Name cannot exceed 50 characters.",
  ),
  username: usernameSchema,
  email: normalizedEmailSchema,
  password: passwordSchema,
});

export const loginSchema = z.strictObject({
  identifier: requiredText(
    254,
    "Username or email is required.",
    "Username or email cannot exceed 254 characters.",
  )
    .refine(
      (value) =>
        !value.includes("@") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      { message: "Please provide a valid email address." },
    )
    .transform((value) => (value.includes("@") ? value.toLowerCase() : value)),
  password: z.string().min(1, { message: "Password is required." }),
});

export const changePasswordSchema = z.strictObject({
  currentPassword: z.string().optional().default(""),
  newPassword: passwordSchema,
});

export const forgotPasswordSchema = z.strictObject({
  email: normalizedEmailSchema,
});

export const resetPasswordSchema = z.strictObject({
  email: normalizedEmailSchema,
  otp: otpSchema,
  newPassword: passwordSchema,
});

export const verifyEmailOtpSchema = z.strictObject({
  email: normalizedEmailSchema,
  otp: otpSchema,
});

export const resendVerificationOtpSchema = z.strictObject({
  email: normalizedEmailSchema,
});

export const googleAuthSchema = z.strictObject({
  credential: z
    .string()
    .trim()
    .min(1, { message: "Google credential token is required." }),
});

export const demoLoginSchema = z.strictObject({
  personaKey: z
    .string()
    .trim()
    .min(1, { message: "Demo persona key is required." })
    .max(40, { message: "Invalid demo persona key." }),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type VerifyEmailOtpInput = z.infer<typeof verifyEmailOtpSchema>;
export type ResendVerificationOtpInput = z.infer<typeof resendVerificationOtpSchema>;
export type GoogleAuthInput = z.infer<typeof googleAuthSchema>;
export type DemoLoginInput = z.infer<typeof demoLoginSchema>;
