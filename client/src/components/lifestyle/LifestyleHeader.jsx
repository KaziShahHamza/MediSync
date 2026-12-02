// client/src/components/lifestyle/LifestyleHeader.jsx

// Renders the compact lifestyle page header with title, icon, and description.
// Uses semantic Light/Dark surfaces matching the Dashboard and Health headers.

import { Activity } from "lucide-react";

export default function LifestyleHeader() {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:px-6 sm:py-5">
      <div className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <Activity size={22} />
        </div>

        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-[var(--color-heading)] sm:text-2xl">
            Lifestyle Score
          </h1>
          <p className="truncate text-xs text-[var(--color-muted)] sm:text-sm">
            Assess daily habits and track how they shape your overall health.
          </p>
        </div>
      </div>
    </section>
  );
}
