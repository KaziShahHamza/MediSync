// client/src/components/blood/find-donor/DonorResultItem.jsx

// Renders a compact donor result row with Warm Coral blood-group badge.
// Provides direct phone contact on both desktop and mobile layouts.

import { Droplets, MapPin, Phone } from "lucide-react";

export default function DonorResultItem({ donor }) {
  const phoneHref = `tel:${donor.bloodDonationContactNumber}`;

  return (
    <div className="px-4 py-3 transition hover:bg-[var(--color-surface-muted)]/60">
      {/* Compact desktop row. */}
      <div className="hidden md:grid md:grid-cols-[1fr_1.4fr_1.6fr_auto] md:items-center md:gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
            <Droplets size={16} />
          </span>

          <span className="text-sm font-bold text-[var(--color-heading)]">
            {donor.bloodGroup}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-[var(--color-text)]">
          <MapPin size={14} className="shrink-0 text-[var(--color-muted)]" />
          <span className="truncate">{donor.district}</span>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-[var(--color-secondary)]">
          <MapPin size={14} className="shrink-0 text-[var(--color-muted)]" />
          <span className="truncate">{donor.upazila}</span>
        </div>

        <div className="flex justify-end">
          <a
            href={phoneHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
          >
            <Phone size={13} />
            Contact
          </a>
        </div>
      </div>

      {/* Compact mobile row. */}
      <div className="flex items-center justify-between gap-3 md:hidden">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-sm font-bold text-[var(--color-danger)]">
            {donor.bloodGroup}
          </span>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--color-heading)]">
              {donor.district}
            </p>
            <p className="truncate text-xs text-[var(--color-muted)]">
              {donor.upazila}
            </p>
          </div>
        </div>

        <a
          href={phoneHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
        >
          <Phone size={13} />
          Call
        </a>
      </div>
    </div>
  );
}
