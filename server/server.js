// server/server.js

// Creates the MediSync Express server with hardened HTTP, CORS, body, and NoSQL guards.
// Establishes MongoDB connectivity and registers all rate-limited and authenticated routes.

import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";

import sanitizeMongo from "./middlewares/sanitizeMongo.js";
import demoReadOnly from "./middlewares/demoReadOnly.js";
import { aiRouteLimiter } from "./middlewares/rateLimiters.js";
import { startGuestCleanupCron } from "./services/guestService.js";

import authRoutes from "./routes/auth.routes.js";
import medicineRoutes from "./routes/medicine.routes.js";
import healthRoutes from "./routes/health.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import prescriptionRoutes from "./routes/prescription.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import exportRoutes from "./routes/export.routes.js";
import reportRoutes from "./routes/report.routes.js";
import lifestyleRoutes from "./routes/lifestyle.routes.js";
import bloodRoutes from "./routes/blood.routes.js";

const LOCAL_DEV_ORIGINS = [
  "http://localhost:5173",
  "http://localhost:4173",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:4173",
];

// Builds the normalized set of allowed browser origins from CLIENT_URL and localhost.
function buildAllowedOrigins() {
  const configuredOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  return new Set([...LOCAL_DEV_ORIGINS, ...configuredOrigins]);
}

const allowedOrigins = buildAllowedOrigins();
const app = express();

// Trust the first upstream reverse proxy (Render) for accurate client IPs and secure cookies.
app.set("trust proxy", 1);

// Set defensive HTTP headers while allowing cross-origin API fetches before proxy cutover.
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

// Restrict browser cross-origin requests to whitelisted frontend origins with credentials support.
app.use(
  cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin.replace(/\/+$/, ""))) {
        return callback(null, true);
      }

      const corsError = new Error("Origin not allowed by CORS policy.");
      corsError.status = 403;

      return callback(corsError);
    },
  }),
);

// Cap JSON request payloads at 100 KB and strip MongoDB operator keys ($ and .).
app.use(express.json({ limit: "100kb" }));
app.use(sanitizeMongo);

// Establish the MongoDB connection.
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    startGuestCleanupCron();
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}

// Enforce read-only protection on all non-GET API routes for demo personas.
app.use("/api", demoReadOnly);

// Register application API routes.
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ai", aiRouteLimiter, aiRoutes);
app.use("/api/export", exportRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/lifestyle", lifestyleRoutes);
app.use("/api/blood", bloodRoutes);

// Return consistent JSON errors for oversized payloads, malformed JSON, and rejected CORS origins.
app.use((err, _req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err?.type === "entity.too.large" || err?.status === 413) {
    return res.status(413).json({
      message: "Request payload exceeds the 100 KB limit.",
    });
  }

  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON request body.",
    });
  }

  if (err?.status === 403) {
    return res.status(403).json({
      message: err.message || "Forbidden.",
    });
  }

  console.error("Unhandled server error:", err);

  return res.status(500).json({
    message: "Internal server error.",
  });
});

// Start HTTP server after database initialization.
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
