// client/src/hooks/useDashboard.js

// Loads dashboard data and cached AI health summaries for the authenticated user.
// Provides AI generation, PDF export, live time, and greeting state via apiClient.

import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import apiClient from "../utils/apiClient";
import { useAuth } from "../context/AuthContext";

// Lightweight per-user in-memory cache so revisiting /dashboard renders instantly
// while fresh data revalidates silently in the background.
const dashboardCache = {
  userId: null,
  data: null,
  aiSummary: null,
  aiGeneratedAt: null,
  aiMessage: "",
  hasAiCache: false,
};

export default function useDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const userId = user?.id || user?._id || null;

  const isSameUserCache = Boolean(userId && dashboardCache.userId === userId);

  // Initialize from per-user cache when available to eliminate repeat skeleton flashes.
  const [data, setData] = useState(() =>
    isSameUserCache ? dashboardCache.data : null,
  );

  const [aiSummary, setAiSummary] = useState(() =>
    isSameUserCache ? dashboardCache.aiSummary : null,
  );
  const [aiGeneratedAt, setAiGeneratedAt] = useState(() =>
    isSameUserCache ? dashboardCache.aiGeneratedAt : null,
  );
  const [aiLoading, setAiLoading] = useState(
    () => !(isSameUserCache && dashboardCache.hasAiCache),
  );
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiMessage, setAiMessage] = useState(() =>
    isSameUserCache ? dashboardCache.aiMessage : "",
  );

  // Reset in-memory cache when switching users or logging out.
  useEffect(() => {
    if (dashboardCache.userId !== userId) {
      dashboardCache.userId = userId;
      dashboardCache.data = null;
      dashboardCache.aiSummary = null;
      dashboardCache.aiGeneratedAt = null;
      dashboardCache.aiMessage = "";
      dashboardCache.hasAiCache = false;
    }
  }, [userId]);

  // Track current local time for greeting updates.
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
          dashboardCache.userId = userId;
          dashboardCache.data = result;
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

        const mergedData = {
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
        };

        dashboardCache.userId = userId;
        dashboardCache.data = mergedData;
        setData(mergedData);
      } catch (err) {
        console.error("Dashboard loading failed:", err);
      }
    }

    fetchDashboard();
  }, [userId]);

  // Load the cached AI summary when the dashboard mounts.
  useEffect(() => {
    async function fetchAiSummary() {
      try {
        const result = await apiClient("/api/ai/summary");

        dashboardCache.userId = userId;
        dashboardCache.aiSummary = result.summary;
        dashboardCache.aiGeneratedAt = result.generatedAt;
        dashboardCache.aiMessage = result.message || "";
        dashboardCache.hasAiCache = true;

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
  }, [userId]);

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

  // Navigates to the dedicated 1-page A4 clinical health report print preview.
  const handleExportPDF = useCallback(() => {
    navigate("/export/health-report");
  }, [navigate]);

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

    pdfLoading: false,

    time,
    greeting,

    handleGenerateSummary,
    handleExportPDF,
  };
}
