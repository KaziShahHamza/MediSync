// server/middlewares/demoReadOnly.ts

// Blocks all state-changing API mutations for read-only demo accounts.
// Permits safe read methods and public auth/session-switching endpoints.

import type { NextFunction, Request, Response } from "express";

import User from "../models/User.js";
import { verifyRequestUserId } from "../utils/authCookie.js";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

const ALLOWED_DEMO_AUTH_PATHS = new Set([
  "/auth/logout",
  "/auth/login",
  "/auth/signup",
  "/auth/google",
  "/auth/demo",
  "/auth/guest",
  "/auth/forgot-password",
  "/auth/reset-password",
]);

// Rejects non-GET API requests when the authenticated account has role "demo".
export default async function demoReadOnly(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  if (SAFE_METHODS.has(req.method)) {
    return next();
  }

  if (ALLOWED_DEMO_AUTH_PATHS.has(req.path)) {
    return next();
  }

  const userId = verifyRequestUserId(req);

  if (!userId) {
    return next();
  }

  try {
    const user = await User.findById(userId).select("role").lean();

    if (user?.role === "demo") {
      return res.status(403).json({
        message:
          "Demo accounts are read-only. Create a free account or start a guest session to save changes.",
        code: "DEMO_READ_ONLY",
      });
    }

    return next();
  } catch (error) {
    return next(error);
  }
}
