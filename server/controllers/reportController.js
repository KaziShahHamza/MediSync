// server/controllers/reportController.js

// Handles authenticated medical report CRUD operations and AI summary requests.
// Enforces per-user report ownership and maximum record limits.

import Report from "../models/Report.js";

import { generateMedicalDocumentSummary } from "../services/medicalDocumentAiService.js";
import { parseCloudinaryImageUrl } from "../utils/cloudinaryImageFetch.js";

const MAX_REPORTS_PER_USER = 5;

// Fetch all reports belonging to the authenticated user.
export async function getReports(req, res) {
  try {
    const reports = await Report.find({
      user: req.userId,
    }).sort({ createdAt: -1 });

    return res.json(reports);
  } catch (err) {
    return res.status(500).json({
      message: "Failed to fetch reports",
    });
  }
}

// Create a new report for the authenticated user.
export async function createReport(req, res) {
  try {
    const reportCount = await Report.countDocuments({
      user: req.userId,
    });

    if (reportCount >= MAX_REPORTS_PER_USER) {
      return res.status(400).json({
        message: `You can add a maximum of ${MAX_REPORTS_PER_USER} reports.`,
      });
    }

    const { title, imageUrl } = req.body;
    const safeImageUrl = parseCloudinaryImageUrl(imageUrl);

    const report = await Report.create({
      user: req.userId,
      title,
      imageUrl: safeImageUrl,
    });

    return res.status(201).json(report);
  } catch (err) {
    if (err.expose && err.status) {
      return res.status(err.status).json({
        message: err.message,
      });
    }

    return res.status(400).json({
      message: "Failed to create report",
    });
  }
}

// Generate or return the cached report AI summary.
export async function analyzeReport(req, res) {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    if (report.aiSummary) {
      return res.json({
        report,
        cached: true,
      });
    }

    const summary = await generateMedicalDocumentSummary(
      report.imageUrl,
      "report",
      req.body?.language,
    );

    report.aiSummary = summary;
    report.aiAnalyzedAt = new Date();

    await report.save();

    return res.json({
      report,
      cached: false,
    });
  } catch (err) {
    console.error("Report AI analysis failed:", err);

    if (err.status === 429) {
      return res.status(429).json({
        message: "AI request limit reached. Please try again later.",
      });
    }

    if (err.expose && err.status) {
      return res.status(err.status).json({
        message: err.message,
      });
    }

    return res.status(500).json({
      message: "Failed to analyze report.",
    });
  }
}

// Delete a report belonging to the authenticated user.
export async function deleteReport(req, res) {
  try {
    await Report.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    return res.json({
      success: true,
    });
  } catch (err) {
    return res.status(400).json({
      message: "Failed to delete report",
    });
  }
}
