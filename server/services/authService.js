// server/services/authService.js

// Handles authentication database operations, password hashing, and 7-day JWT issuance.
// Provides safe user serialization for signup, login, and session revalidation.

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/User.js";
import { JWT_EXPIRES_IN } from "../utils/authCookie.js";
import { sendSignupVerificationOtp } from "./signupOtpService.js";

// Build the user object safe for API responses.
export function createSafeUserData(user) {
  return {
    _id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    profilePhotoUrl: user.profilePhotoUrl || "",
    role: user.role || "user",
    guestExpiresAt: user.guestExpiresAt || null,
    hasPassword: Boolean(user.password),
    googleLinked: Boolean(user.googleId),
  };
}

// Signs an authentication JWT carrying the canonical { id: user._id } payload.
export function signAuthToken(userId, { expiresIn = JWT_EXPIRES_IN } = {}) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn,
  });
}

// Fetches the current authenticated user for session revalidation (/api/auth/me).
export async function getAuthenticatedUser(userId) {
  const user = await User.findById(userId);

  if (!user) {
    return null;
  }

  if (
    user.role === "guest" &&
    user.guestExpiresAt &&
    user.guestExpiresAt.getTime() <= Date.now()
  ) {
    return null;
  }

  return createSafeUserData(user);
}

// Create a new user account and send a 6-digit email verification OTP.
export async function signupUser({ name, username, email, password }) {
  const normalizedEmail = email.toLowerCase();

  // Check whether the email is already registered.
  const existingEmail = await User.findOne({ email: normalizedEmail });

  if (existingEmail && existingEmail.isEmailVerified !== false) {
    const error = new Error("Email already exists");
    error.status = 400;
    throw error;
  }

  // Check whether the username is already taken by another account.
  const existingUsername = await User.findOne({ username });

  if (
    existingUsername &&
    (!existingEmail || !existingUsername._id.equals(existingEmail._id))
  ) {
    const error = new Error("Username already exists");
    error.status = 400;
    throw error;
  }

  // Hash the password before storing the account.
  const hashedPassword = await bcrypt.hash(password, 10);

  let user;

  if (existingEmail) {
    // Refresh an unverified pending signup so the user can retry verification.
    existingEmail.name = name;
    existingEmail.username = username;
    existingEmail.password = hashedPassword;
    user = existingEmail;
  } else {
    user = await User.create({
      name,
      username,
      email: normalizedEmail,
      password: hashedPassword,
      isEmailVerified: false,
    });
  }

  await sendSignupVerificationOtp(user);

  return {
    requiresVerification: true,
    email: user.email,
    message: "A 6-digit verification code has been sent to your email.",
  };
}

// Authenticate an existing user account.
export async function loginUser({ identifier, password }) {
  let user;

  // Determine whether the identifier is an email.
  const isEmail = identifier.includes("@");

  if (isEmail) {
    user = await User.findOne({
      email: identifier.toLowerCase(),
    });
  } else {
    user = await User.findOne({
      username: identifier,
    });
  }

  // Return the existing API error for unknown users.
  if (!user) {
    return {
      error: "User not found",
      status: 404,
    };
  }

  // Guard Google-only accounts that have not yet set a local password.
  if (!user.password) {
    return {
      error:
        "This account uses Google Sign-In. Please continue with Google or reset your password.",
      status: 400,
    };
  }

  // Compare the supplied password with the stored hash.
  const ok = await bcrypt.compare(password, user.password);

  if (!ok) {
    return {
      error: "Wrong password",
      status: 401,
    };
  }

  // Block login until email/password signups complete 6-digit OTP verification.
  if (user.isEmailVerified === false) {
    return {
      error: "Please verify your email address before logging in.",
      status: 403,
      requiresVerification: true,
      email: user.email,
    };
  }

  // Generate the 7-day authentication token.
  const token = signAuthToken(user._id);

  return {
    token,
    user: createSafeUserData(user),
  };
}
