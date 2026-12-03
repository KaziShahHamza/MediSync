// client/src/hooks/useDashboard.js

// Loads dashboard data and cached AI health summaries for the authenticated user.
// Provides AI generation, PDF export, live time, and greeting state via apiClient.

import { useCallback, useEffect, useState } from "react";

import apiClient from "../utils/apiClient";

export default function useDashboard() {
  // Store dashboard and AI summary state.
  const [data, setData] = useState(null);

  const [aiSummary, setAiSummary] = useState(null);
  const [aiGeneratedAt, setAiGeneratedAt] = useState(null);
  const [aiLoading, setAiLoading] = useState(true);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiMessage, setAiMessage] = useState("");

  // Track PDF export state and current local time.
  const [pdfLoading, setPdfLoading] = useState(false);
  const [time, setTime] = useState(new Date());

  // Load the dashboard data once when the hook mounts.
  // Falls back to individual endpoints if the backend hasn't restarted with the expanded payload yet.
  useEffect(() => {
    async function fetchDashboard() {
      try {
        const result = await apiClient("/api/dashboard");

        const needsFallback =
          !Array.isArray(result?.activeMedicines) ||
          !Array.isArray(result?.doctors) ||
          !Array.isArray(result?.prescriptions) ||
          !Array.isArray(result?.reports) ||
          typeof result?.summary?.reports !== "number";

        if (!needsFallback) {
          setData(result);
          return;
        }

        const [medicinesRes, doctorsRes, prescriptionsRes, reportsRes] =
          await Promise.allSettled([
            apiClient("/api/medicines"),
            apiClient("/api/doctors"),
            apiClient("/api/prescriptions"),
            apiClient("/api/reports"),
          ]);

        const medicinesList =
          medicinesRes.status === "fulfilled" && Array.isArray(medicinesRes.value)
            ? medicinesRes.value
            : [];
        const doctorsList =
          doctorsRes.status === "fulfilled" && Array.isArray(doctorsRes.value)
            ? doctorsRes.value
            : [];
        const prescriptionsList =
          prescriptionsRes.status === "fulfilled" &&
          Array.isArray(prescriptionsRes.value)
            ? prescriptionsRes.value
            : [];
        const reportsList =
          reportsRes.status === "fulfilled" && Array.isArray(reportsRes.value)
            ? reportsRes.value
            : [];

        setData({
          ...result,
          summary: {
            ...result?.summary,
            reports:
              typeof result?.summary?.reports === "number"
                ? result.summary.reports
                : reportsList.length,
          },
          activeMedicines: Array.isArray(result?.activeMedicines)
            ? result.activeMedicines
            : medicinesList.filter((item) => item?.isActive !== false),
          doctors: Array.isArray(result?.doctors) ? result.doctors : doctorsList,
          prescriptions: Array.isArray(result?.prescriptions)
            ? result.prescriptions
            : prescriptionsList,
          reports: Array.isArray(result?.reports) ? result.reports : reportsList,
        });
      } catch (err) {
        console.error("Dashboard loading failed:", err);
      }
    }

    fetchDashboard();
  }, []);

  // Load the cached AI summary when the dashboard mounts.
  useEffect(() => {
    async function fetchAiSummary() {
      try {
        const result = await apiClient("/api/ai/summary");

        setAiSummary(result.summary);
        setAiGeneratedAt(result.generatedAt);
        setAiMessage(result.message || "");
      } catch (err) {
        console.error("AI summary loading failed:", err);

        setAiMessage("Unable to load the AI health summary right now.");
      } finally {
        setAiLoading(false);
      }
    }

    fetchAiSummary();
  }, []);

  // Keep the displayed time synchronized with the current second.
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Generate a fresh AI health summary through the backend.
  const handleGenerateSummary = useCallback(async (language = "en") => {
    setAiGenerating(true);
    setAiMessage("");

    try {
      const result = await apiClient("/api/ai/summary/generate", {
        method: "POST",
        body: { language },
      });

      setAiSummary(result.summary);
      setAiGeneratedAt(result.generatedAt);
      setAiMessage("");
    } catch (err) {
      console.error("AI summary generation failed:", err);

      setAiMessage(err.message || "Failed to generate AI summary.");
    } finally {
      setAiGenerating(false);
    }
  }, []);

  // Requests and downloads the generated health report PDF.
  const handleExportPDF = useCallback(async () => {
    setPdfLoading(true);

    try {
      const blob = await apiClient("/api/export/health-report", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `MediSync-Health-Report-${
        new Date().toISOString().split("T")[0]
      }.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF export failed:", err);

      alert(err.message || "Failed to export health report. Please try again.");
    } finally {
      setPdfLoading(false);
    }
  }, []);

  // Derive the 4-part greeting (Morning 5-11, Afternoon 12-16, Evening 17-21, Night 22-4).
  const hour = time.getHours();
  const greeting =
    hour >= 5 && hour < 12
      ? "Morning"
      : hour >= 12 && hour < 17
        ? "Afternoon"
        : hour >= 17 && hour < 22
          ? "Evening"
          : "Night";

  return {
    data,

    aiSummary,
    aiGeneratedAt,
    aiLoading,
    aiGenerating,
    aiMessage,

    pdfLoading,

    time,
    greeting,

    handleGenerateSummary,
    handleExportPDF,
  };
}
