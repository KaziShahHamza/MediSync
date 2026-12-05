// server/models/Medicine.ts

// Defines medicines, dosage schedules, pricing, and treatment periods.
// Supports both strip-priced and unit-priced medicine records.

import mongoose, { type InferSchemaType } from "mongoose";

// Defines dosage timing and quantity information.
const dosageSchema = new mongoose.Schema(
  {
    time: {
      type: String,
      enum: ["morning", "noon", "night"],
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Dosage quantity must be an integer.",
      },
    },
  },
  { _id: false },
);

// Defines the medicine document structure.
const medicineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "tablet",
        "capsule",
        "syrup",
        "antibiotic",
        "injection",
        "cream",
        "ointment",
        "drops",
        "inhaler",
        "other",
      ],
      default: "tablet",
    },

    pricingType: {
      type: String,
      enum: ["strip", "unit"],
      required: true,
    },

    pricePerStrip: {
      type: Number,
      default: null,
      min: 0,
    },

    piecesPerStrip: {
      type: Number,
      default: null,
      min: 1,
      validate: {
        validator: function (value: number | null | undefined): boolean {
          return value == null || Number.isInteger(value);
        },
        message: "Pieces per strip must be an integer.",
      },
    },

    pricePerUnit: {
      type: Number,
      default: null,
      min: 0,
    },

    unitsPerMonth: {
      type: Number,
      default: null,
      min: 1,
      validate: {
        validator: function (value: number | null | undefined): boolean {
          return value == null || Number.isInteger(value);
        },
        message: "Units needed per month must be an integer.",
      },
    },

    dosage: {
      type: [dosageSchema],
      default: [],
    },

    imageUrl: {
      type: String,
      trim: true,
      default: "",
    },

    startDate: {
      type: Date,
      default: null,
    },

    endDate: {
      type: Date,
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

export type MedicineRecord = InferSchemaType<typeof medicineSchema>;

export default mongoose.model("Medicine", medicineSchema);
