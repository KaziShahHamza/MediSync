// server/models/User.ts

// Defines the core authenticated user account.
// Stores identity, login credentials, and profile photo metadata.

import mongoose, { type InferSchemaType } from "mongoose";

// Defines the user account document structure.
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: function requirePasswordUnlessGoogle(this: {
        googleId?: string;
      }): boolean {
        return !this.googleId;
      },
      default: "",
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    role: {
      type: String,
      enum: ["user", "demo", "guest"],
      default: "user",
    },

    guestExpiresAt: {
      type: Date,
      default: null,
      index: true,
    },

    guestAiRequestsUsed: {
      type: Number,
      default: 0,
      min: 0,
    },

    guestUploadsUsed: {
      type: Number,
      default: 0,
      min: 0,
    },

    profilePhotoUrl: {
      type: String,
      default: "",
      trim: true,
    },

    profilePhotoPublicId: {
      type: String,
      default: "",
      trim: true,
    },

    isEmailVerified: {
      type: Boolean,
      default: true,
    },

    emailVerificationOtpHash: {
      type: String,
      default: "",
    },

    emailVerificationOtpExpiresAt: {
      type: Date,
      default: null,
    },

    emailVerificationOtpAttempts: {
      type: Number,
      default: 0,
    },

    passwordResetOtpHash: {
      type: String,
      default: "",
    },

    passwordResetOtpExpiresAt: {
      type: Date,
      default: null,
    },

    passwordResetOtpAttempts: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export type UserRecord = InferSchemaType<typeof userSchema>;

export default mongoose.model("User", userSchema);
