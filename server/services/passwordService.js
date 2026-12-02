// server/services/passwordService.js

// Handles authenticated password updates and SHA-256 email OTP password resets.
// Enforces 10-minute OTP expiry, 5-attempt lockout, and timing-safe hash checks.

import crypto from "node:crypto";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import { sendEmail } from "./emailService.js";

const OTP_EXPIRY_MS = 10 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

// Hashes a 6-digit OTP string using SHA-256 hex digest.
export function hashResetOtp(otp) {
  return crypto.createHash("sha256").update(String(otp)).digest("hex");
}

// Compares two SHA-256 hex digests in constant time.
function matchesOtpHash(incomingOtp, storedHash) {
  if (!storedHash || typeof storedHash !== "string") {
    return false;
  }

  const incomingHash = hashResetOtp(incomingOtp);
  const incomingBuffer = Buffer.from(incomingHash, "hex");
  const storedBuffer = Buffer.from(storedHash, "hex");

  if (
    incomingBuffer.length === 0 ||
    incomingBuffer.length !== storedBuffer.length
  ) {
    return false;
  }

  return crypto.timingSafeEqual(incomingBuffer, storedBuffer);
}

// Clears all password reset OTP fields on a user document.
function clearOtpFields(user) {
  user.passwordResetOtpHash = "";
  user.passwordResetOtpExpiresAt = null;
  user.passwordResetOtpAttempts = 0;
}

// Escapes HTML special characters for safe interpolation in email templates.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char] || char;
  });
}

// Builds the password reset OTP email content.
function buildOtpEmailContent({ name, otp }) {
  const safeName = name || "there";
  const escapedName = escapeHtml(safeName);

  return {
    subject: "MediSync Password Reset Code",
    text: `Hi ${safeName},

Your MediSync password reset code is: ${otp}

This code expires in 10 minutes and can be tried up to 5 times.
If you did not request a password reset, you can safely ignore this email.`,
    html: `<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
  <h2 style="margin-bottom: 8px;">MediSync Password Reset</h2>
  <p>Hi ${escapedName},</p>
  <p>Use the 6-digit code below to reset your MediSync password:</p>
  <p style="font-size: 28px; font-weight: 700; letter-spacing: 6px; margin: 16px 0; color: #0284c7;">${otp}</p>
  <p style="color: #475569; font-size: 14px;">This code expires in 10 minutes and allows up to 5 attempts. If you did not request this, you can safely ignore this email.</p>
</div>`,
  };
}

// Updates the password for an authenticated user after verifying currentPassword.
export async function changeUserPassword(
  userId,
  { currentPassword, newPassword },
) {
  const user = await User.findById(userId);

  if (!user) {
    return { error: "User not found.", status: 404 };
  }

  if (user.role && user.role !== "user") {
    return {
      error: "Password updates are not available for demo or guest sessions.",
      status: 403,
    };
  }

  if (user.password) {
    if (!currentPassword) {
      return { error: "Current password is required.", status: 400 };
    }

    const matchesCurrent = await bcrypt.compare(currentPassword, user.password);

    if (!matchesCurrent) {
      return { error: "Current password is incorrect.", status: 401 };
    }

    if (currentPassword === newPassword) {
      return {
        error: "New password must be different from your current password.",
        status: 400,
      };
    }
  }

  user.password = await bcrypt.hash(newPassword, 10);
  clearOtpFields(user);
  await user.save();

  return { message: "Password updated successfully." };
}

// Generates and emails a 6-digit SHA-256 hashed OTP for password reset.
export async function requestPasswordResetOtp(email) {
  const normalizedEmail = email.trim().toLowerCase();
  const genericResponse = {
    message:
      "If an account with that email exists, a 6-digit reset code has been sent.",
  };

  const user = await User.findOne({ email: normalizedEmail });

  // Avoid leaking whether an email address is registered or belongs to demo/guest.
  if (!user || (user.role && user.role !== "user")) {
    return genericResponse;
  }

  const otp = crypto.randomInt(100000, 1000000).toString();

  user.passwordResetOtpHash = hashResetOtp(otp);
  user.passwordResetOtpExpiresAt = new Date(Date.now() + OTP_EXPIRY_MS);
  user.passwordResetOtpAttempts = 0;
  await user.save();

  const content = buildOtpEmailContent({ name: user.name, otp });

  try {
    await sendEmail({
      to: [user.email],
      subject: content.subject,
      text: content.text,
      html: content.html,
    });
  } catch (error) {
    // Roll back stored OTP when transactional delivery fails.
    clearOtpFields(user);
    await user.save();
    console.error("Failed to send password reset OTP:", error);

    return {
      error: "Unable to send reset code right now. Please try again later.",
      status: 503,
    };
  }

  return genericResponse;
}

// Verifies the 6-digit OTP and updates the user's password.
export async function resetPasswordWithOtp({ email, otp, newPassword }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user || !user.passwordResetOtpHash || !user.passwordResetOtpExpiresAt) {
    return { error: "Invalid or expired reset code.", status: 400 };
  }

  if (user.passwordResetOtpExpiresAt.getTime() < Date.now()) {
    clearOtpFields(user);
    await user.save();
    return {
      error: "Reset code has expired. Please request a new one.",
      status: 400,
    };
  }

  if (user.passwordResetOtpAttempts >= MAX_OTP_ATTEMPTS) {
    clearOtpFields(user);
    await user.save();
    return {
      error: "Too many invalid attempts. Please request a new reset code.",
      status: 429,
    };
  }

  const isValid = matchesOtpHash(otp, user.passwordResetOtpHash);

  if (!isValid) {
    user.passwordResetOtpAttempts += 1;

    if (user.passwordResetOtpAttempts >= MAX_OTP_ATTEMPTS) {
      clearOtpFields(user);
      await user.save();
      return {
        error: "Too many invalid attempts. Please request a new reset code.",
        status: 429,
      };
    }

    await user.save();
    return { error: "Invalid reset code.", status: 400 };
  }

  user.password = await bcrypt.hash(newPassword, 10);
  clearOtpFields(user);
  await user.save();

  return { message: "Password reset successfully. You can now log in." };
}
