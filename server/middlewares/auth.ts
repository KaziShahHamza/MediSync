// server/middlewares/auth.ts

// Authenticates protected requests using httpOnly session cookies or JWT bearer tokens.
// Attaches the verified user ID to req.userId for downstream ownership scoping.

import type { NextFunction, Request, Response } from "express";

import { verifyRequestUserId } from "../utils/authCookie.js";

// Validates the session cookie or authorization header and populates req.userId.
export default function auth(
  req: Request,
  res: Response,
  next: NextFunction,
): Response | void {
  const userId = verifyRequestUserId(req);

  // Reject requests without a valid session cookie or bearer token.
  if (!userId) {
    return res.sendStatus(401);
  }

  // Expose the authenticated user ID to downstream handlers.
  req.userId = userId;

  return next();
}
