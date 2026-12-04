// server/services/exportService.js

// Collects the authenticated user's core clinical health data for 1-page A4 printing.
// Excludes images, AI summaries, and non-clinical contacts so payloads stay minimal.

import User from "../models/User.js";
import Profile from "../models/Profile.js";
import Medicine from "../models/Medicine.js";
import HealthLog from "../models/HealthLog.js";

import { calculateBMI, getBMICategory } from "../utils/healthCalculations.js";

// Fetches doctor-ready clinical data scoped strictly to the authenticated user.
export async function getHealthReportData(userId) {
  const [
    user,
    profile,
    latestBP,
    latestFasting,
    latestPostMeal,
    latestRandom,
    latestWeight,
    medicines,
  ] = await Promise.all([
    User.findById(userId).select("name"),
    Profile.findOne({ user: userId }),
    HealthLog.findOne({ user: userId, type: "bp" }).sort({ createdAt: -1 }),
    HealthLog.findOne({
      user: userId,
      type: "diabetes",
      glucoseTiming: "fasting",
    }).sort({ createdAt: -1 }),
    HealthLog.findOne({
      user: userId,
      type: "diabetes",
      glucoseTiming: "postMeal",
    }).sort({ createdAt: -1 }),
    HealthLog.findOne({
      user: userId,
      type: "diabetes",
      glucoseTiming: "random",
    }).sort({ createdAt: -1 }),
    HealthLog.findOne({ user: userId, type: "weight" }).sort({ createdAt: -1 }),
    Medicine.find({ user: userId, isActive: true })
      .select("name type dosage startDate endDate")
      .sort({ startDate: -1 }),
  ]);

  // Calculate BMI using the shared server calculation helper.
  const bmiValue = calculateBMI(latestWeight?.weight, profile?.height);

  const bmi = bmiValue
    ? {
        value: bmiValue,
        category: getBMICategory(bmiValue),
        date: latestWeight?.createdAt || null,
      }
    : null;

  // Return strictly clinical patient info, vitals, history, and active medications.
  return {
    generatedAt: new Date().toISOString(),

    patient: {
      name: user?.name || "",
      dob: profile?.dob || null,
      sex: profile?.gender || "",
      bloodGroup: profile?.bloodGroup || "",
      height: profile?.height || null,
      allergies: profile?.allergies || "",
      chronicIllnesses: Array.isArray(profile?.chronicIllnesses)
        ? profile.chronicIllnesses
        : [],
      surgeries: profile?.surgeries || "",
    },

    vitals: {
      bloodPressure: latestBP
        ? {
            high: latestBP.High,
            low: latestBP.Low,
            date: latestBP.createdAt,
          }
        : null,

      diabetes: {
        fasting: latestFasting
          ? {
              glucose: latestFasting.glucose,
              date: latestFasting.recordedAt || latestFasting.createdAt,
            }
          : null,

        postMeal: latestPostMeal
          ? {
              glucose: latestPostMeal.glucose,
              date: latestPostMeal.recordedAt || latestPostMeal.createdAt,
            }
          : null,

        random: latestRandom
          ? {
              glucose: latestRandom.glucose,
              date: latestRandom.recordedAt || latestRandom.createdAt,
            }
          : null,
      },

      weight: latestWeight
        ? {
            value: latestWeight.weight,
            date: latestWeight.createdAt,
          }
        : null,

      bmi,
    },

    medicines: medicines.map((med) => ({
      id: med._id,
      name: med.name,
      type: med.type,
      dosage: Array.isArray(med.dosage) ? med.dosage : [],
      startDate: med.startDate,
      endDate: med.endDate || null,
    })),
  };
}
