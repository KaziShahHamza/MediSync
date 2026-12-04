// server/controllers/exportController.js

// Handles authenticated health report data export requests.
// Returns lightweight clinical JSON so the client renders and prints the A4 report.

import { getHealthReportData } from "../services/exportService.js";

// Returns the authenticated user's clinical health report payload as JSON.
export async function generateHealthReport(req, res) {
  try {
    const reportData = await getHealthReportData(req.userId);
    res.status(200).json(reportData);
  } catch (error) {
    console.error("Failed to fetch health report data:", error);
    res.status(500).json({
      message: "Failed to load health report data.",
    });
  }
}
