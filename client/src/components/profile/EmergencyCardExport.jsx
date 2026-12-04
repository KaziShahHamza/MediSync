// client/src/components/profile/EmergencyCardExport.jsx

// Renders compact print/PDF export actions on the Profile page for Health Report and Emergency Card.
// Navigates to the dedicated client-side print/PDF views at /export/health-report and /export/emergency-card.

import { useNavigate } from "react-router-dom";
import { FileText, Printer, ShieldAlert } from "lucide-react";

export default function EmergencyCardExport() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {/* Health Report PDF export */}
      <div className="flex flex-col gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <FileText size={18} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--color-heading)]">
              Health Report (Print / PDF)
            </p>

            <p className="truncate text-xs text-[var(--color-muted)]">
              1-page clinical summary for doctors
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/export/health-report")}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition hover:brightness-105 sm:w-auto"
        >
          <Printer size={14} />
          <span>Open Report</span>
        </button>
      </div>

      {/* Emergency Card PDF export */}
      <div className="flex flex-col gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
            <ShieldAlert size={18} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--color-heading)]">
              Emergency Card (Print / PDF)
            </p>

            <p className="truncate text-xs text-[var(--color-muted)]">
              Front &amp; back wallet ID with blood group &amp; contacts
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/export/emergency-card")}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition hover:brightness-105 sm:w-auto"
        >
          <Printer size={14} />
          <span>Open Card</span>
        </button>
      </div>
    </div>
  );
}
