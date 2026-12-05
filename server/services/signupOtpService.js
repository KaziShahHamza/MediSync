// server/services/signupOtpService.js

// Handles 6-digit SHA-256 hashed email verification OTPs for new signups.
// Sends verification codes via emailService and activates accounts upon match.

import crypto from "node:crypto";

import User from "../models/User.js";
import { sendEmail } from "./emailService.js";
import { createSafeUserData, signAuthToken } from "./authService.js";

const OTP_EXPIRY_MS = 10 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

// Hashes a 6-digit OTP with SHA-256 so raw codes are never stored in MongoDB.
function hashOtp(otp) {
  return crypto.createHash("sha256").update(String(otp)).digest("hex");
}

// Performs a constant-time comparison between an incoming OTP and a stored hash.
function matchesOtpHash(incomingOtp, storedHash) {
  if (!storedHash || typeof storedHash !== "string") {
    return false;
  }

  const incomingHash = hashOtp(incomingOtp);
  const incomingBuffer = Buffer.from(incomingHash, "hex");
  const storedBuffer = Buffer.from(storedHash, "hex");

  if (incomingBuffer.length !== storedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(incomingBuffer, storedBuffer);
}

// Clears all email verification OTP metadata on a user document.
function clearVerificationOtp(user) {
  user.emailVerificationOtpHash = "";
  user.emailVerificationOtpExpiresAt = null;
  user.emailVerificationOtpAttempts = 0;
}

// Builds plain-text and HTML email bodies for the 6-digit signup verification code.
function buildVerificationEmail({ name, otp }) {
  const safeName = name || "there";
  const subject = "Your MediSync Verification Code";
  const text = [
    `Hi ${safeName},`,
    "",
    `Your MediSync email verification code is: ${otp}`,
    "",
    "This code expires in 10 minutes. If you did not create a MediSync account, you can safely ignore this email.",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; color: #0f172a;">
      <h2 style="color: #2563eb;">Verify your MediSync account</h2>
      <p>Hi ${safeName},</p>
      <p>Use the 6-digit code below to verify your email address and finish signing up:</p>
      <div style="margin: 24px 0; padding: 16px; background: #eff6ff; border-radius: 12px; text-align: center; font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #1d4ed8;">
        ${otp}
      </div>
      <p style="font-size: 13px; color: #475569;">This code expires in 10 minutes.</p>
    </div>
  `;

  return { subject, text, html };
}

// Generates, stores, and emails a 6-digit signup verification OTP for a user.
export async function sendSignupVerificationOtp(user) {
  const otp = String(crypto.randomInt(100000, 1000000));

  user.emailVerificationOtpHash = hashOtp(otp);
  user.emailVerificationOtpExpiresAt = new Date(Date.now() + OTP_EXPIRY_MS);
  user.emailVerificationOtpAttempts = 0;
  await user.save();

  const content = buildVerificationEmail({ name: user.name, otp });
  const delivery = await sendEmail({
    to: user.email,
    ...content,
  });

  if (!delivery.sent) {
    clearVerificationOtp(user);
    await user.save();

    const error = new Error(
      "Could not send verification email. Please try again later.",
    );
    error.status = 503;
    throw error;
  }
}

// Verifies a 6-digit signup OTP, activates the account, and issues a 7-day JWT.
export async function verifySignupOtp({ email, otp }) {
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    return { error: "Invalid or expired verification code.", status: 400 };
  }

  if (user.isEmailVerified) {
    const token = signAuthToken(user._id);
    return { token, user: createSafeUserData(user) };
  }

  if (!user.emailVerificationOtpHash || !user.emailVerificationOtpExpiresAt) {
    return { error: "Invalid or expired verification code.", status: 400 };
  }

  if (user.emailVerificationOtpExpiresAt.getTime() < Date.now()) {
    clearVerificationOtp(user);
    await user.save();
    return {
      error: "Verification code has expired. Please request a new code.",
      status: 400,
    };
  }

  if (user.emailVerificationOtpAttempts >= MAX_OTP_ATTEMPTS) {
    clearVerificationOtp(user);
    await user.save();
    return {
      error: "Too many incorrect attempts. Please request a new code.",
      status: 400,
    };
  }

  const isValid = matchesOtpHash(otp, user.emailVerificationOtpHash);

  if (!isValid) {
    user.emailVerificationOtpAttempts += 1;
    if (user.emailVerificationOtpAttempts >= MAX_OTP_ATTEMPTS) {
      clearVerificationOtp(user);
    }
    await user.save();
    return { error: "Invalid verification code.", status: 400 };
  }

  user.isEmailVerified = true;
  clearVerificationOtp(user);
  await user.save();

  const token = signAuthToken(user._id);

  return {
    token,
    user: createSafeUserData(user),
  };
}

// Resends a fresh 6-digit verification OTP to an unverified account.
export async function resendSignupOtp(email) {
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user || user.isEmailVerified) {
    return {
      message: "If this email has a pending signup, a new code has been sent.",
    };
  }

  await sendSignupVerificationOtp(user);

  return {
    message: "A new 6-digit verification code has been sent to your email.",
  };
}
