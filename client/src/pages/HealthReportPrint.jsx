// client/src/pages/HealthReportPrint.jsx

// Dedicated client-side A4 white-paper print/PDF preview for the Health Report.
// Fetches lightweight clinical JSON and prints via the browser's native vector PDF engine.

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Printer, RefreshCw } from "lucide-react";

import apiClient from "../utils/apiClient";
import HealthReportSheet from "../components/export/HealthReportSheet";

export default function HealthReportPrint() {
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadReport() {
    setLoading(true);
    setError("");
    try {
      const data = await apiClient("/api/export/health-report");
      setReport(data);
    } catch (err) {
      console.error("Failed to load health report:", err);
      setError(err.message || "Unable to load health report data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReport();
  }, []);

  // Set clean document title so browser "Save as PDF" suggests the right filename.
  useEffect(() => {
    const previousTitle = document.title;
    const today = new Date().toISOString().split("T")[0];
    document.title = `MediSync-Health-Report-${today}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  function handlePrint() {
    window.print();
  }

  return (
    <div className="a4-workspace flex flex-col">
      {/* Top print toolbar (hidden during print) */}
      <div className="no-print sticky top-0 z-20 border-b border-slate-300/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>

            <div>
              <h1 className="text-sm font-bold text-slate-900 dark:text-white">
                1-Page A4 Clinical Health Report
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Choose <strong>Save as PDF</strong> in your print dialog · No
                images or AI summary
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadReport}
              disabled={loading}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              disabled={loading || Boolean(error) || !report}
              className="btn-primary !h-9 !px-4 !text-xs disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Printer size={14} />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Centered A4 paper preview */}
      <div className="a4-scroll-frame flex flex-1 justify-center overflow-x-auto px-4 py-6 sm:py-8">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-sm font-medium text-slate-600 dark:text-slate-300">
            Preparing your 1-page clinical report...
          </div>
        ) : error ? (
          <div className="mx-auto my-12 max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-center shadow-sm dark:border-rose-900/50 dark:bg-slate-900">
            <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
              {error}
            </p>
            <button
              type="button"
              onClick={loadReport}
              className="btn-primary mt-4 !h-9 !px-4 !text-xs"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="shrink-0">
            <HealthReportSheet report={report} />
          </div>
        )}
      </div>
    </div>
  );
}
