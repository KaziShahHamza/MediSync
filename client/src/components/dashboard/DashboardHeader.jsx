// client/src/components/dashboard/DashboardHeader.jsx

// Renders a compact dashboard greeting header with live time, ordinal date, and PDF export.
// Shows 3 aligned pills on desktop and a compact 2-item bar on mobile for clean spacing.

import { Calendar, Clock, Download } from "lucide-react";

import { formatOrdinalDate, formatTime12h } from "../../utils/formatDateTime";

export default function DashboardHeader({
  user,
  greeting,
  time,
  pdfLoading,
  onExportPDF,
}) {
  const formattedTime = formatTime12h(time);
  const formattedDateShort = formatOrdinalDate(time, { short: true });

  // Render a compact dashboard greeting bar and aligned controls.
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:px-6 sm:py-5">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-[var(--color-heading)] sm:text-2xl">
            Good {greeting}
            {user?.name ? `, ${user.name}` : ""}
          </h1>

          <p className="truncate text-xs text-[var(--color-muted)] sm:text-sm">
            Vitals, AI insights, and medical records in one place.
          </p>
        </div>

        {/* Desktop: 3 aligned pills (Time, Date, Export Report). */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <div className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-sm font-bold tabular-nums text-[var(--color-heading)]">
            <Clock size={15} className="text-[var(--color-primary)]" />
            <span>{formattedTime}</span>
          </div>

          <div className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-sm font-medium text-[var(--color-secondary)]">
            <Calendar size={15} className="text-[var(--color-primary)]" />
            <span>{formattedDateShort}</span>
          </div>

          <button
            type="button"
            onClick={onExportPDF}
            disabled={pdfLoading}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 text-sm font-semibold text-[var(--color-heading)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={15} className="text-[var(--color-primary)]" />
            <span>{pdfLoading ? "Generating..." : "Export Report"}</span>
          </button>
        </div>

        {/* Mobile: single-line combined time/date pill + Export Report button. */}
        <div className="flex flex-nowrap items-center justify-between gap-2 sm:hidden">
          <div className="inline-flex h-9 min-w-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2.5 text-[11px]">
            <Clock size={13} className="shrink-0 text-[var(--color-primary)]" />
            <span className="font-bold tabular-nums text-[var(--color-heading)]">
              {formattedTime}
            </span>
            <span className="text-[var(--color-border-strong)]">·</span>
            <span className="truncate font-medium text-[var(--color-muted)]">
              {formattedDateShort}
            </span>
          </div>

          <button
            type="button"
            onClick={onExportPDF}
            disabled={pdfLoading}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 text-[11px] font-semibold text-[var(--color-heading)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={13} className="text-[var(--color-primary)]" />
            <span>{pdfLoading ? "Generating..." : "Export Report"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
