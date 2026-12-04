// client/src/components/profile/EmergencyCardExport.jsx

// Renders a compact, dark-mode-aware action to open the A4 printable Emergency Card.
// Navigates to the dedicated client-side print/PDF view at /export/emergency-card.

import { useNavigate } from "react-router-dom";
import { Printer, ShieldAlert } from "lucide-react";

export default function EmergencyCardExport() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
          <ShieldAlert size={18} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--color-heading)]">
            MediSync Emergency Card (A4 Print / PDF)
          </p>

          <p className="text-xs text-[var(--color-muted)]">
            Open a printable A4 sheet with front &amp; back wallet ID cards,
            blood group, and emergency contacts.
          </p>
        </div>
      </div>

      <div className="shrink-0">
        <button
          type="button"
          onClick={() => navigate("/export/emergency-card")}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition hover:brightness-105 sm:w-auto"
        >
          <Printer size={15} />
          <span>Open A4 Card</span>
        </button>
      </div>
    </div>
  );
}
