// server/models/Prescription.ts

// Defines prescription records owned by individual users.
// Stores document metadata and optional AI-generated summaries.

import mongoose, { type InferSchemaType } from "mongoose";

import { applyEncryptedFields } from "../utils/fieldEncryption.js";

// Defines the prescription document structure.
const prescriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },

    aiSummary: {
      type: String,
      default: null,
      trim: true,
    },

    aiAnalyzedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

applyEncryptedFields(prescriptionSchema, [{ path: "aiSummary", trim: true }]);

export type PrescriptionRecord = InferSchemaType<typeof prescriptionSchema>;

export default mongoose.model("Prescription", prescriptionSchema);
