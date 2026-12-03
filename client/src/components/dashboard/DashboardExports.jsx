// client/src/components/dashboard/DashboardExports.jsx

// Renders a dedicated Dashboard card for downloading the Health Report PDF and Emergency Card PDF.
// Reuses ProfileContext and generateEmergencyCardPdf alongside the server health report export.

import { useState } from "react";
import { Download, FileText, IdCard } from "lucide-react";

import { useProfile } from "../../context/ProfileContext";
import { generateEmergencyCardPdf } from "../../utils/emergencyCard/emergencyCardPdf";

export default function DashboardExports({ pdfLoading, onExportPDF }) {
  const { profile, userInfo } = useProfile();
  const [cardLoading, setCardLoading] = useState(false);
  const [cardError, setCardError] = useState("");

  async function handleDownloadEmergencyCard() {
    if (cardLoading) {
      return;
    }

    try {
      setCardError("");
      setCardLoading(true);
      await generateEmergencyCardPdf(profile, userInfo);
    } catch (err) {
      console.error("Failed to generate emergency card PDF:", err);
      setCardError("Unable to generate Emergency Card PDF. Please try again.");
    } finally {
      setCardLoading(false);
    }
  }

  return (
    <section className="card">
      <div className="mb-4">
        <h2 className="section-title">Downloads &amp; Exports</h2>
        <p className="mt-1 text-xs text-[var(--color-muted)] sm:text-sm">
          Export your latest health report or a wallet-ready emergency card as
          PDF.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Full Health Report PDF export */}
        <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4 transition hover:border-[var(--color-border-accent)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <FileText size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[var(--color-heading)]">
                Health Report PDF
              </p>
              <p className="truncate text-xs text-[var(--color-muted)]">
                Vitals, medicines &amp; lifestyle summary
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExportPDF}
            disabled={pdfLoading}
            className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Download size={14} />
            <span>{pdfLoading ? "Generating..." : "Download"}</span>
          </button>
        </div>

        {/* Wallet-ready Emergency Card PDF export */}
        <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4 transition hover:border-[var(--color-border-accent)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <IdCard size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[var(--color-heading)]">
                Emergency Card PDF
              </p>
              <p className="truncate text-xs text-[var(--color-muted)]">
                Blood group, allergies &amp; ICE contacts
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadEmergencyCard}
            disabled={cardLoading}
            className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Download size={14} />
            <span>{cardLoading ? "Generating..." : "Download"}</span>
          </button>
        </div>
      </div>

      {cardError && (
        <p className="mt-3 text-xs font-medium text-[var(--color-danger)]">
          {cardError}
        </p>
      )}
    </section>
  );
}
