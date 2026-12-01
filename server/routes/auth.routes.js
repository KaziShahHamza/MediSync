// server/routes/auth.routes.js

// Defines authentication endpoints with Zod payload validation and IP rate limiting.
// Connects signup, login, session revalidation (/me), and logout routes to auth controllers.

import express from "express";

import { signup, login, getMe, logout } from "../controllers/authController.js";
import auth from "../middlewares/auth.js";
import {
  authRateLimiter,
  authSessionLimiter,
} from "../middlewares/rateLimiters.js";
import validate from "../middlewares/validate.js";
import { loginSchema, signupSchema } from "../validators/auth.schema.js";

const router = express.Router();

// Register a new user account and issue an httpOnly session cookie.
router.post("/signup", authRateLimiter, validate(signupSchema), signup);

// Authenticate an existing user account and issue an httpOnly session cookie.
router.post("/login", authRateLimiter, validate(loginSchema), login);

// Return the currently authenticated user profile from session cookie or Bearer token.
router.get("/me", authSessionLimiter, auth, getMe);

// Clear the httpOnly session cookie on logout.
router.post("/logout", authSessionLimiter, logout);

export default router;
