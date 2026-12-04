// client/src/pages/EmergencyCardPrint.jsx

// Dedicated client-side A4 white-paper print/PDF preview for the Emergency Medical Card.
// Uses ProfileContext data directly with zero extra server workload.

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Printer } from "lucide-react";

import { useProfile } from "../context/ProfileContext";
import EmergencyCardSheet from "../components/export/EmergencyCardSheet";

export default function EmergencyCardPrint() {
  const navigate = useNavigate();
  const { profile, userInfo, loading } = useProfile();

  // Set clean document title so browser "Save as PDF" suggests the right filename.
  useEffect(() => {
    const previousTitle = document.title;
    const today = new Date().toISOString().split("T")[0];
    document.title = `MediSync-Emergency-Card-${today}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  function handleBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/dashboard");
    }
  }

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
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>

            <div>
              <h1 className="text-sm font-bold text-slate-900 dark:text-white">
                Printable Emergency Medical Card (A4)
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Print at <strong>100% / Actual Size</strong> or choose{" "}
                <strong>Save as PDF</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            disabled={loading}
            className="btn-primary !h-9 !px-4 !text-xs disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Printer size={14} />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Centered A4 paper preview */}
      <div className="a4-scroll-frame flex flex-1 justify-center overflow-x-auto px-4 py-6 sm:py-8">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-sm font-medium text-slate-600 dark:text-slate-300">
            Preparing your emergency card...
          </div>
        ) : (
          <div className="shrink-0">
            <EmergencyCardSheet profile={profile} userInfo={userInfo} />
          </div>
        )}
      </div>
    </div>
  );
}
