// server/routes/auth.routes.js

// Defines authentication endpoints with Zod payload validation and IP rate limiting.
// Connects signup, login, session, password update, and OTP reset routes to controllers.

import express from "express";

import {
  signup,
  verifyEmail,
  resendVerificationOtp,
  login,
  googleLogin,
  getDemoPersonas,
  demoLogin,
  guestLogin,
  getGuestUploadAllowance,
  getMe,
  logout,
  changePassword,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";
import auth from "../middlewares/auth.js";
import {
  authRateLimiter,
  authSessionLimiter,
  guestCreationLimiter,
} from "../middlewares/rateLimiters.js";
import validate from "../middlewares/validate.js";
import {
  loginSchema,
  signupSchema,
  verifyEmailOtpSchema,
  resendVerificationOtpSchema,
  googleAuthSchema,
  demoLoginSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/auth.schema.js";

const router = express.Router();

// Register a new user account and send a 6-digit email verification OTP.
router.post("/signup", authRateLimiter, validate(signupSchema), signup);

// Verify the 6-digit signup OTP and issue an httpOnly session cookie.
router.post(
  "/verify-email",
  authRateLimiter,
  validate(verifyEmailOtpSchema),
  verifyEmail,
);

// Resend a fresh 6-digit signup verification OTP.
router.post(
  "/resend-verification-otp",
  authRateLimiter,
  validate(resendVerificationOtpSchema),
  resendVerificationOtp,
);

// Authenticate an existing user account and issue an httpOnly session cookie.
router.post("/login", authRateLimiter, validate(loginSchema), login);

// Authenticate or register via Google Identity Services ID token.
router.post(
  "/google",
  authRateLimiter,
  validate(googleAuthSchema),
  googleLogin,
);

// List available read-only demo personas for the login quick-pick UI.
router.get("/demo-personas", authSessionLimiter, getDemoPersonas);

// Log in as a selected read-only demo persona.
router.post("/demo", authRateLimiter, validate(demoLoginSchema), demoLogin);

// Start a 2-hour writable guest session capped per IP per hour.
router.post("/guest", guestCreationLimiter, guestLogin);

// Verify remaining Cloudinary upload quota for active guest sessions.
router.get(
  "/guest/upload-allowance",
  authSessionLimiter,
  auth,
  getGuestUploadAllowance,
);

// Return the currently authenticated user profile from session cookie or Bearer token.
router.get("/me", authSessionLimiter, auth, getMe);

// Clear the httpOnly session cookie on logout.
router.post("/logout", authSessionLimiter, logout);

// Update the authenticated user's password from account settings.
router.patch(
  "/password",
  authRateLimiter,
  auth,
  validate(changePasswordSchema),
  changePassword,
);

// Send a 6-digit SHA-256 hashed password reset OTP to the user's email.
router.post(
  "/forgot-password",
  authRateLimiter,
  validate(forgotPasswordSchema),
  forgotPassword,
);

// Verify the 6-digit OTP and replace the user's password.
router.post(
  "/reset-password",
  authRateLimiter,
  validate(resetPasswordSchema),
  resetPassword,
);

export default router;
