// server/services/guestService.js

// Manages 2-hour writable guest sessions and scheduled node-cron expiry cleanup.
// Purges expired guest users, all owned MongoDB documents, and Cloudinary assets.

import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import cron from "node-cron";

import User from "../models/User.js";
import Profile from "../models/Profile.js";
import Medicine from "../models/Medicine.js";
import Prescription from "../models/Prescription.js";
import Report from "../models/Report.js";
import HealthLog from "../models/HealthLog.js";
import Doctor from "../models/Doctor.js";
import LifestyleAssessment from "../models/LifestyleAssessment.js";
import AIReport from "../models/AIReport.js";
import AIChat from "../models/AIChat.js";
import AIChatData from "../models/AIChatData.js";
import AIChatDailyUsage from "../models/AIChatDailyUsage.js";
import EmergencyAlert from "../models/EmergencyAlert.js";
import BloodRequest from "../models/BloodRequest.js";

import {
  GUEST_COOKIE_MAX_AGE_MS,
  GUEST_JWT_EXPIRES_IN,
} from "../utils/authCookie.js";
import { deleteProfilePhoto } from "../utils/profileHelpers.js";
import { createSafeUserData, signAuthToken } from "./authService.js";

const MAX_ACTIVE_GUESTS = 200;
let cronTask = null;

// Extracts a Cloudinary publicId from an HTTPS res.cloudinary.com upload URL.
export function extractCloudinaryPublicId(imageUrl) {
  if (typeof imageUrl !== "string" || !imageUrl.includes("res.cloudinary.com")) {
    return "";
  }

  try {
    const parsed = new URL(imageUrl);
    const segments = decodeURIComponent(parsed.pathname)
      .split("/")
      .filter(Boolean);
    const uploadIdx = segments.indexOf("upload");

    if (uploadIdx === -1 || uploadIdx + 1 >= segments.length) {
      return "";
    }

    let assetSegments = segments.slice(uploadIdx + 1);
    const versionIdx = assetSegments.findIndex((seg) => /^v\d+$/.test(seg));

    if (versionIdx !== -1) {
      assetSegments = assetSegments.slice(versionIdx + 1);
    }

    if (assetSegments.length === 0) {
      return "";
    }

    const joined = assetSegments.join("/");
    return joined.replace(/\.[a-z0-9]+$/i, "");
  } catch {
    return "";
  }
}

// Deletes Cloudinary images uploaded during expired guest sessions when configured.
async function destroyGuestCloudinaryAssets(publicIds) {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    return;
  }

  const uniqueIds = [...new Set(publicIds.filter(Boolean))];

  for (const publicId of uniqueIds) {
    try {
      await deleteProfilePhoto(publicId);
    } catch (error) {
      console.warn(
        `Failed to delete expired guest Cloudinary asset (${publicId}):`,
        error.message,
      );
    }
  }
}

// Purges all expired guest accounts and every user-owned record across collections.
export async function cleanupExpiredGuestSessions() {
  const now = new Date();
  const expiredUsers = await User.find({
    role: "guest",
    guestExpiresAt: { $lte: now },
  })
    .select("_id profilePhotoPublicId profilePhotoUrl")
    .lean();

  if (expiredUsers.length === 0) {
    return { deletedUsers: 0 };
  }

  const expiredIds = expiredUsers.map((user) => user._id);

  const [medicines, prescriptions, reports] = await Promise.all([
    Medicine.find({ user: { $in: expiredIds } }).select("imageUrl").lean(),
    Prescription.find({ user: { $in: expiredIds } }).select("imageUrl").lean(),
    Report.find({ user: { $in: expiredIds } }).select("imageUrl").lean(),
  ]);

  const cloudinaryIds = [
    ...expiredUsers.map(
      (u) =>
        u.profilePhotoPublicId || extractCloudinaryPublicId(u.profilePhotoUrl),
    ),
    ...medicines.map((m) => extractCloudinaryPublicId(m.imageUrl)),
    ...prescriptions.map((p) => extractCloudinaryPublicId(p.imageUrl)),
    ...reports.map((r) => extractCloudinaryPublicId(r.imageUrl)),
  ];

  await destroyGuestCloudinaryAssets(cloudinaryIds);

  await Promise.all([
    Profile.deleteMany({ user: { $in: expiredIds } }),
    Medicine.deleteMany({ user: { $in: expiredIds } }),
    Prescription.deleteMany({ user: { $in: expiredIds } }),
    Report.deleteMany({ user: { $in: expiredIds } }),
    HealthLog.deleteMany({ user: { $in: expiredIds } }),
    Doctor.deleteMany({ user: { $in: expiredIds } }),
    LifestyleAssessment.deleteMany({ user: { $in: expiredIds } }),
    AIReport.deleteMany({ user: { $in: expiredIds } }),
    AIChat.deleteMany({ user: { $in: expiredIds } }),
    AIChatData.deleteMany({ user: { $in: expiredIds } }),
    AIChatDailyUsage.deleteMany({ user: { $in: expiredIds } }),
    EmergencyAlert.deleteMany({ user: { $in: expiredIds } }),
    BloodRequest.deleteMany({ user: { $in: expiredIds } }),
  ]);

  const userDeleteResult = await User.deleteMany({ _id: { $in: expiredIds } });

  return { deletedUsers: userDeleteResult.deletedCount || 0 };
}

// Provisions a temporary 2-hour writable guest account with starter profile data.
export async function createGuestSession() {
  let activeGuests = await User.countDocuments({
    role: "guest",
    guestExpiresAt: { $gt: new Date() },
  });

  if (activeGuests >= MAX_ACTIVE_GUESTS) {
    await cleanupExpiredGuestSessions();
    activeGuests = await User.countDocuments({
      role: "guest",
      guestExpiresAt: { $gt: new Date() },
    });

    if (activeGuests >= MAX_ACTIVE_GUESTS) {
      return {
        error:
          "Guest sandbox capacity reached. Please try a Read-Only Demo or create a free account.",
        status: 503,
      };
    }
  }

  const suffix = crypto.randomBytes(4).toString("hex");
  const username = `guest_${suffix}`;
  const email = `${username}@medisync.guest`;
  const hashedPassword = await bcrypt.hash(
    crypto.randomBytes(24).toString("hex"),
    10,
  );
  const guestExpiresAt = new Date(Date.now() + GUEST_COOKIE_MAX_AGE_MS);

  const user = await User.create({
    name: `Guest (${suffix.slice(0, 4).toUpperCase()})`,
    username,
    email,
    password: hashedPassword,
    role: "guest",
    guestExpiresAt,
  });

  await Profile.create({
    user: user._id,
    bloodGroup: "O+",
    bloodDonorStatus: "no",
  });

  const token = signAuthToken(user._id, { expiresIn: GUEST_JWT_EXPIRES_IN });

  return {
    token,
    maxAge: GUEST_COOKIE_MAX_AGE_MS,
    user: createSafeUserData(user),
  };
}

// Starts the 15-minute background sweep that purges expired guest sessions.
export function startGuestCleanupCron() {
  if (cronTask) {
    return cronTask;
  }

  // Run one non-blocking sweep at server startup.
  cleanupExpiredGuestSessions().catch((error) => {
    console.error("Initial guest cleanup error:", error);
  });

  cronTask = cron.schedule("*/15 * * * *", async () => {
    try {
      const { deletedUsers } = await cleanupExpiredGuestSessions();
      if (deletedUsers > 0) {
        console.log(`Cleaned up ${deletedUsers} expired guest session(s).`);
      }
    } catch (error) {
      console.error("Scheduled guest cleanup error:", error);
    }
  });

  return cronTask;
}
