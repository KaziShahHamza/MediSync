// server/services/demoService.js

// Seeds and authenticates read-only demo persona accounts.
// Ensures demo personas have realistic health data on first use or CLI seed.

import crypto from "node:crypto";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import Profile from "../models/Profile.js";
import Medicine from "../models/Medicine.js";
import HealthLog from "../models/HealthLog.js";
import Doctor from "../models/Doctor.js";
import LifestyleAssessment from "../models/LifestyleAssessment.js";
import { DEMO_PERSONAS, PUBLIC_DEMO_PERSONAS } from "../data/demoPersonas.js";
import { createSafeUserData, signAuthToken } from "./authService.js";

// Returns the public list of available read-only demo personas.
export function listDemoPersonas() {
  return PUBLIC_DEMO_PERSONAS;
}

// Seeds or refreshes a single demo persona and its owned health records.
export async function seedDemoPersona(persona, { refresh = false } = {}) {
  let user = await User.findOne({ username: persona.username });

  if (!user) {
    const randomPassword = crypto.randomBytes(24).toString("hex");
    const hashedPassword = await bcrypt.hash(randomPassword, 10);

    user = await User.create({
      name: persona.name,
      username: persona.username,
      email: persona.email,
      password: hashedPassword,
      role: "demo",
    });
  } else if (user.role !== "demo") {
    user.role = "demo";
    await user.save();
  }

  const existingProfile = await Profile.findOne({ user: user._id }).lean();

  if (existingProfile && !refresh) {
    return user;
  }

  if (refresh) {
    await Promise.all([
      Profile.deleteMany({ user: user._id }),
      Medicine.deleteMany({ user: user._id }),
      HealthLog.deleteMany({ user: user._id }),
      Doctor.deleteMany({ user: user._id }),
      LifestyleAssessment.deleteMany({ user: user._id }),
    ]);
  }

  await Profile.create({
    user: user._id,
    ...persona.profile,
  });

  if (persona.medicines?.length) {
    await Medicine.insertMany(
      persona.medicines.map((med) => ({ ...med, user: user._id })),
    );
  }

  if (persona.healthLogs?.length) {
    await HealthLog.insertMany(
      persona.healthLogs.map((log) => ({ ...log, user: user._id })),
    );
  }

  if (persona.doctors?.length) {
    for (const doctor of persona.doctors) {
      await Doctor.create({ ...doctor, user: user._id });
    }
  }

  if (persona.lifestyle) {
    await LifestyleAssessment.create({
      user: user._id,
      ...persona.lifestyle,
      assessedAt: new Date(),
    });
  }

  return user;
}

// Seeds or refreshes all configured demo personas.
export async function seedAllDemoPersonas({ refresh = false } = {}) {
  const results = [];

  for (const persona of DEMO_PERSONAS) {
    const user = await seedDemoPersona(persona, { refresh });
    results.push({ key: persona.key, username: user.username, id: user._id });
  }

  return results;
}

// Authenticates a visitor into a read-only demo persona by key.
export async function loginDemoPersona(personaKey) {
  const persona = DEMO_PERSONAS.find((item) => item.key === personaKey);

  if (!persona) {
    return { error: "Selected demo persona was not found.", status: 404 };
  }

  const user = await seedDemoPersona(persona, { refresh: false });
  const token = signAuthToken(user._id);

  return {
    token,
    user: createSafeUserData(user),
  };
}
