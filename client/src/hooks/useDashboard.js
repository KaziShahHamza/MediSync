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
  useEffect(() => {
    async function fetchDashboard() {
      try {
        const result = await apiClient("/api/dashboard");
        setData(result);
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

  // Derive the greeting from the current local hour.
  const greeting =
    time.getHours() < 12
      ? "Morning"
      : time.getHours() < 18
        ? "Afternoon"
        : "Evening";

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
