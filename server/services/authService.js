// server/services/authService.js

// Handles authentication database operations, password hashing, and 7-day JWT issuance.
// Provides safe user serialization for signup, login, and session revalidation.

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/User.js";
import { JWT_EXPIRES_IN } from "../utils/authCookie.js";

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

// Create a new user account.
export async function signupUser({ name, username, email, password }) {
  // Check whether the username is already registered.
  const existingUsername = await User.findOne({
    username,
  });

  if (existingUsername) {
    const error = new Error("Username already exists");
    error.status = 400;
    throw error;
  }

  // Check whether the email is already registered.
  const existingEmail = await User.findOne({
    email: email.toLowerCase(),
  });

  if (existingEmail) {
    const error = new Error("Email already exists");
    error.status = 400;
    throw error;
  }

  // Hash the password before storing the account.
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    username,
    email,
    password: hashedPassword,
  });

  // Generate the 7-day authentication token.
  const token = signAuthToken(user._id);

  return {
    token,
    user: createSafeUserData(user),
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

  // Generate the 7-day authentication token.
  const token = signAuthToken(user._id);

  return {
    token,
    user: createSafeUserData(user),
  };
}
