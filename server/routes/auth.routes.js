// server/routes/auth.routes.js

// Defines authentication endpoints with Zod payload validation and IP rate limiting.
// Connects signup and login routes to auth controllers.

import express from "express";

import { signup, login } from "../controllers/authController.js";
import { authRateLimiter } from "../middlewares/rateLimiters.js";
import validate from "../middlewares/validate.js";
import { loginSchema, signupSchema } from "../validators/auth.schema.js";

const router = express.Router();

// Register a new user account.
router.post("/signup", authRateLimiter, validate(signupSchema), signup);

// Authenticate an existing user account.
router.post("/login", authRateLimiter, validate(loginSchema), login);

export default router;
