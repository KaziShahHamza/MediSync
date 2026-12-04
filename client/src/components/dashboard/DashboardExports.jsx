// client/src/components/dashboard/DashboardExports.jsx

// Renders a dedicated Dashboard card for opening the A4 Health Report and Emergency Card print views.
// Uses client-side A4 white-paper print/PDF workspaces with zero server PDF load.

import { useNavigate } from "react-router-dom";
import { FileText, IdCard, Printer } from "lucide-react";

export default function DashboardExports({ pdfLoading, onExportPDF }) {
  const navigate = useNavigate();

  return (
    <section className="glass-surface rounded-2xl border p-4">
      <div className="mb-4">
        <h2 className="section-title">Downloads &amp; Exports</h2>
        <p className="mt-1 text-xs text-[var(--color-muted)] sm:text-sm">
          Open clean A4 white-paper views to print or save as PDF directly from
          your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* 1-Page Clinical Health Report A4 print view */}
        <div className="glass-surface flex min-w-0 flex-col gap-3 rounded-2xl border p-4 transition hover:border-[var(--color-border-accent)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <FileText size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[var(--color-heading)]">
                Health Report (A4 Print / PDF)
              </p>
              <p className="truncate text-xs text-[var(--color-muted)]">
                1-page clinical summary for doctors
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExportPDF}
            disabled={pdfLoading}
            className="btn-primary !h-9 w-full shrink-0 !px-3.5 !text-xs backdrop-blur-md backdrop-saturate-150 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Printer size={14} />
            <span>Open A4 Report</span>
          </button>
        </div>

        {/* Wallet-ready Emergency Card A4 print view */}
        <div className="glass-surface flex min-w-0 flex-col gap-3 rounded-2xl border p-4 transition hover:border-[var(--color-border-accent)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
              <IdCard size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[var(--color-heading)]">
                Emergency Card (A4 Print / PDF)
              </p>
              <p className="truncate text-xs text-[var(--color-muted)]">
                Front &amp; back wallet ID with blood group &amp; emergency
                contacts
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/export/emergency-card")}
            className="btn-primary !h-9 w-full shrink-0 !px-3.5 !text-xs backdrop-blur-md backdrop-saturate-150 sm:w-auto"
          >
            <Printer size={14} />
            <span>Open A4 Card</span>
          </button>
        </div>
      </div>
    </section>
  );
}
