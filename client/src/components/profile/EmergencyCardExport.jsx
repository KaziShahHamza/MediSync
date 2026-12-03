// client/src/components/profile/EmergencyCardExport.jsx

// Renders a compact, dark-mode-aware Emergency Card PDF export action.
// Handles PDF generation state, errors, and download actions.

import { useState } from "react";
import { Download, ShieldAlert } from "lucide-react";

import { generateEmergencyCardPdf } from "../../utils/emergencyCard/emergencyCardPdf";

export default function EmergencyCardExport({ profile, userInfo }) {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    if (generating) return;

    try {
      setError("");
      setGenerating(true);

      await generateEmergencyCardPdf(profile, userInfo);
    } catch (err) {
      console.error("Failed to generate emergency card PDF:", err);
      setError("Unable to generate PDF. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
          <ShieldAlert size={18} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--color-heading)]">
            MediSync Emergency Card
          </p>

          <p className="text-xs text-[var(--color-muted)]">
            Download a wallet-ready PDF with your blood group & emergency
            contacts.
          </p>
        </div>
      </div>

      <div className="shrink-0">
        <button
          type="button"
          onClick={handleDownload}
          disabled={generating}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Download size={15} />
          {generating ? "Generating..." : "Download Card"}
        </button>

        {error && (
          <p className="mt-1.5 text-xs text-[var(--color-danger)]" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
