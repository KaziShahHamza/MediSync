// server/scripts/seedDemoPersonas.js

// CLI script to seed or refresh all read-only MediSync demo personas.
// Run via `npm run seed:demo` inside the server directory.

import "dotenv/config";
import mongoose from "mongoose";

import { seedAllDemoPersonas } from "../services/demoService.js";

async function main() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is required to seed demo personas.");
  }

  const refresh = process.argv.includes("--refresh");

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB. Seeding demo personas...");

  const seeded = await seedAllDemoPersonas({ refresh });
  console.log(
    `Seeded ${seeded.length} demo personas:`,
    seeded.map((item) => item.username).join(", "),
  );

  await mongoose.disconnect();
}

main().catch((error) => {
  console.error("Failed to seed demo personas:", error);
  process.exit(1);
});
