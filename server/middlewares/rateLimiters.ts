// server/middlewares/rateLimiters.ts

// Defines rate-limiting policies for authentication and AI generation routes.
// Protects login/signup from brute-force abuse and caps session/Gemini API request bursts.

import type { Request } from "express";
import { rateLimit, ipKeyGenerator } from "express-rate-limit";

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;

// Caps writable guest session creation to 3 per IP per hour to prevent bot abuse.
export const guestCreationLimiter = rateLimit({
  windowMs: ONE_HOUR_MS,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message:
      "Guest session limit reached for this network. Please try a Read-Only Demo or create a free account.",
  },
});

// Caps login and signup attempts per IP address within a 15-minute window.
export const authRateLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many authentication attempts. Please try again in 15 minutes.",
  },
});

// Bounds session check (/me) and logout traffic per IP while permitting normal SPA reloads.
export const authSessionLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many session requests. Please slow down and try again shortly.",
  },
});

// Provides an overall ceiling across /api/ai read and write endpoints per IP.
// Actual Gemini API calls are separately capped at 20/15m by aiGenerationLimiter.
export const aiRouteLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many AI requests. Please slow down and try again shortly.",
  },
});

// Caps Gemini generation mutations per authenticated user (falling back to IP).
export const aiGenerationLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) =>
    req.userId ? `user:${req.userId}` : ipKeyGenerator(req.ip || ""),
  message: {
    message: "AI request limit reached. Please try again later.",
  },
});
