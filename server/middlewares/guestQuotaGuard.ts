// server/middlewares/guestQuotaGuard.ts

// Enforces strict Gemini AI and Cloudinary upload quotas for 2-hour guest sessions.
// Uses atomic MongoDB increments so concurrent requests cannot bypass limits.

import type { NextFunction, Request, RequestHandler, Response } from "express";

import User from "../models/User.js";

export const MAX_GUEST_AI_REQUESTS = 3;
export const MAX_GUEST_UPLOADS = 2;

interface GuestQuotaUser {
  role?: string;
  guestExpiresAt?: Date | null;
  guestAiRequestsUsed?: number;
  guestUploadsUsed?: number;
}

export interface GuestUploadQuotaGuardOptions {
  onlyWhenBodyField?: string | null;
}

export type GuestUploadAllowanceResult =
  | { allowed: true; remaining: number | null }
  | { error: string; status: number };

// Checks whether the user is an expired guest and returns true when expired.
function isGuestExpired(user: GuestQuotaUser | null): boolean {
  return Boolean(
    user?.role === "guest" &&
      user.guestExpiresAt &&
      user.guestExpiresAt.getTime() <= Date.now(),
  );
}

// Atomically caps Gemini AI generation requests to MAX_GUEST_AI_REQUESTS per guest.
export async function guestAiQuotaGuard(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const user = (await User.findById(req.userId)
      .select("role guestExpiresAt guestAiRequestsUsed")
      .lean()) as GuestQuotaUser | null;

    if (!user) {
      return res.sendStatus(401);
    }

    if (user.role !== "guest") {
      return next();
    }

    if (isGuestExpired(user)) {
      return res.status(401).json({
        message: "Guest session has expired.",
      });
    }

    const updated = await User.findOneAndUpdate(
      {
        _id: req.userId,
        role: "guest",
        guestAiRequestsUsed: { $lt: MAX_GUEST_AI_REQUESTS },
      },
      { $inc: { guestAiRequestsUsed: 1 } },
      { new: true },
    )
      .select("_id")
      .lean();

    if (!updated) {
      return res.status(429).json({
        message: `Guest AI trial limit reached (${MAX_GUEST_AI_REQUESTS} requests per session). Create a free account for full AI access.`,
        code: "GUEST_AI_QUOTA_EXCEEDED",
      });
    }

    return next();
  } catch (error) {
    return next(error);
  }
}

// Atomically caps Cloudinary-backed image saves to MAX_GUEST_UPLOADS per guest.
export function createGuestUploadQuotaGuard({
  onlyWhenBodyField = null,
}: GuestUploadQuotaGuardOptions = {}): RequestHandler {
  return async function guestUploadQuotaGuard(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      if (onlyWhenBodyField) {
        const fieldValue = req.body?.[onlyWhenBodyField];
        if (typeof fieldValue !== "string" || !fieldValue.trim()) {
          return next();
        }
      }

      const user = (await User.findById(req.userId)
        .select("role guestExpiresAt guestUploadsUsed")
        .lean()) as GuestQuotaUser | null;

      if (!user) {
        return res.sendStatus(401);
      }

      if (user.role !== "guest") {
        return next();
      }

      if (isGuestExpired(user)) {
        return res.status(401).json({
          message: "Guest session has expired.",
        });
      }

      const updated = await User.findOneAndUpdate(
        {
          _id: req.userId,
          role: "guest",
          guestUploadsUsed: { $lt: MAX_GUEST_UPLOADS },
        },
        { $inc: { guestUploadsUsed: 1 } },
        { new: true },
      )
        .select("_id")
        .lean();

      if (!updated) {
        return res.status(429).json({
          message: `Guest upload trial limit reached (${MAX_GUEST_UPLOADS} images per session). Create a free account for unlimited uploads.`,
          code: "GUEST_UPLOAD_QUOTA_EXCEEDED",
        });
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export const guestUploadQuotaGuard = createGuestUploadQuotaGuard();

// Returns remaining upload allowance so the client can abort before Cloudinary upload.
export async function checkGuestUploadAllowance(
  userId: string,
): Promise<GuestUploadAllowanceResult> {
  const user = (await User.findById(userId)
    .select("role guestExpiresAt guestUploadsUsed")
    .lean()) as GuestQuotaUser | null;

  if (!user) {
    return { error: "Session expired.", status: 401 };
  }

  if (user.role !== "guest") {
    return { allowed: true, remaining: null };
  }

  if (isGuestExpired(user)) {
    return { error: "Guest session has expired.", status: 401 };
  }

  const used = user.guestUploadsUsed || 0;
  const remaining = Math.max(0, MAX_GUEST_UPLOADS - used);

  if (remaining === 0) {
    return {
      error: `Guest upload trial limit reached (${MAX_GUEST_UPLOADS} images per session). Create a free account for unlimited uploads.`,
      status: 429,
    };
  }

  return { allowed: true, remaining };
}
