// server/services/googleAuthService.js

// Verifies Google Identity Services ID tokens via google-auth-library.
// Links existing email accounts or provisions new users and issues 7-day JWTs.

import crypto from "node:crypto";
import { OAuth2Client } from "google-auth-library";

import User from "../models/User.js";
import { createSafeUserData, signAuthToken } from "./authService.js";

const oauthClient = new OAuth2Client();

// Generates a unique username derived from the verified Google email address.
async function generateUniqueUsername(email) {
  const localPart = email
    .split("@")[0]
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "")
    .slice(0, 24);

  const base = localPart || "user";

  const existingBase = await User.exists({ username: base });
  if (!existingBase) {
    return base;
  }

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const suffix = crypto.randomBytes(3).toString("hex");
    const candidate = `${base}_${suffix}`;
    const exists = await User.exists({ username: candidate });

    if (!exists) {
      return candidate;
    }
  }

  return `${base}_${Date.now().toString(36)}`;
}

// Verifies a Google ID token and returns a MediSync auth payload or error.
export async function authenticateWithGoogle(credential) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();

  if (!clientId) {
    return {
      error: "Google Sign-In is not configured on the server.",
      status: 503,
    };
  }

  let payload;

  try {
    const ticket = await oauthClient.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });
    payload = ticket.getPayload();
  } catch {
    return {
      error: "Invalid or expired Google credential.",
      status: 401,
    };
  }

  const googleId = payload?.sub;
  const email = payload?.email?.trim().toLowerCase();
  const emailVerified = Boolean(payload?.email_verified);

  if (!googleId || !email || !emailVerified) {
    return {
      error: "Google account must have a verified email address.",
      status: 401,
    };
  }

  const displayName = (payload?.name?.trim() || email.split("@")[0]).slice(
    0,
    50,
  );
  const pictureUrl =
    typeof payload?.picture === "string" &&
    payload.picture.startsWith("https://")
      ? payload.picture
      : "";

  // Prefer lookup by googleId, then link an existing account with matching email.
  let user = await User.findOne({ googleId });

  if (!user) {
    user = await User.findOne({ email });

    if (user) {
      user.googleId = googleId;

      if (!user.profilePhotoUrl && pictureUrl) {
        user.profilePhotoUrl = pictureUrl;
      }

      await user.save();
    } else {
      const username = await generateUniqueUsername(email);

      user = await User.create({
        name: displayName,
        username,
        email,
        googleId,
        profilePhotoUrl: pictureUrl,
      });
    }
  }

  const token = signAuthToken(user._id);

  return {
    token,
    user: createSafeUserData(user),
  };
}
