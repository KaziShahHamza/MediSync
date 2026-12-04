// client/src/components/blood/blood-request/BloodRequestItem.jsx

// Renders a compact blood request row with Warm Coral urgent accents.
// Highlights manageable requests and provides responsive contact, edit, and delete actions.

import { Building2, Droplets, MapPin, Pencil, Phone, Trash2 } from "lucide-react";

import {
  formatExpiry,
  formatTimeAgo,
} from "../../../utils/blood/bloodRequestHelpers";
import { getManagementToken } from "../../../utils/blood/bloodRequestStorage";

export default function BloodRequestItem({ request, user, onEdit, onDelete }) {
  const isOwner = Boolean(user && request.isOwner);
  const hasVerifiedManagementToken = Boolean(
    !user && getManagementToken(request.id),
  );
  const canManage = isOwner || hasVerifiedManagementToken;

  const managementActionClass =
    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]";

  return (
    <div
      className={`group px-4 py-3.5 transition hover:bg-[var(--color-surface-muted)]/60 ${
        canManage
          ? "border-l-4 border-[var(--color-primary)] bg-[var(--color-primary-soft)]/35"
          : ""
      }`}
    >
      {/* Compact desktop layout. */}
      <div className="hidden lg:grid lg:grid-cols-[0.95fr_1.15fr_1.3fr_1.7fr_1fr_auto] lg:items-center lg:gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
            <Droplets size={17} />
          </span>

          <div className="min-w-0">
            <p className="text-base font-bold text-[var(--color-heading)]">
              {request.bloodGroup}
            </p>

            {canManage && (
              <span className="inline-block rounded-full bg-[var(--color-primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-primary)]">
                My request
              </span>
            )}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-[var(--color-heading)]">
            {request.bagsNeeded} bag{request.bagsNeeded !== 1 ? "s" : ""}
          </p>

          <span
            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${
              request.compensationOffered
                ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                : "bg-[var(--color-surface-muted)] text-[var(--color-muted)]"
            }`}
          >
            {request.compensationOffered ? "Travel cost" : "No compensation"}
          </span>
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[var(--color-heading)]">
            {request.district}
          </p>
          <p className="truncate text-xs text-[var(--color-muted)]">
            {request.upazila}
          </p>
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[var(--color-heading)]">
            {request.hospital?.name}
          </p>
          <p className="truncate text-xs text-[var(--color-muted)]">
            {request.hospital?.address}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-[var(--color-secondary)]">
            {formatTimeAgo(request.createdAt)}
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--color-muted)]">
            {formatExpiry(request.expiresAt)}
          </p>
        </div>

        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(request)}
            className={managementActionClass}
            aria-label="Edit blood request"
            title="Edit request"
          >
            <Pencil size={14} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(request)}
            className={`${managementActionClass} hover:border-[var(--color-danger-border)] hover:bg-[var(--color-danger-soft)] hover:text-[var(--color-danger)]`}
            aria-label="Delete blood request"
            title="Delete request"
          >
            <Trash2 size={14} />
          </button>

          <a
            href={`tel:${request.contactPhone}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#F43F5E]/85 to-[#E11D48]/85 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(244,63,94,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#E11D48]/95 hover:to-[#BE123C]/95 hover:shadow-[0_10px_24px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
          >
            <Phone size={13} />
            Call
          </a>
        </div>
      </div>

      {/* Compact mobile layout. */}
      <div className="space-y-3 lg:hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-sm font-bold text-[var(--color-danger)]">
              {request.bloodGroup}
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-[var(--color-heading)]">
                  {request.bagsNeeded} bag{request.bagsNeeded !== 1 ? "s" : ""}
                </p>

                {canManage && (
                  <span className="rounded-full bg-[var(--color-primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-primary)]">
                    My request
                  </span>
                )}
              </div>

              <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                {formatTimeAgo(request.createdAt)} ·{" "}
                {formatExpiry(request.expiresAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(request)}
              className="rounded-lg p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"
              aria-label="Edit blood request"
            >
              <Pencil size={15} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(request)}
              className="rounded-lg p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-danger-soft)] hover:text-[var(--color-danger)]"
              aria-label="Delete blood request"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        <div className="space-y-1.5 text-xs text-[var(--color-secondary)]">
          <p className="flex items-center gap-1.5">
            <MapPin size={13} className="shrink-0 text-[var(--color-muted)]" />
            <span>
              {request.district}, {request.upazila}
            </span>
          </p>

          {request.hospital?.name && (
            <p className="flex items-center gap-1.5">
              <Building2
                size={13}
                className="shrink-0 text-[var(--color-muted)]"
              />
              <span className="truncate">{request.hospital.name}</span>
            </p>
          )}
        </div>

        <a
          href={`tel:${request.contactPhone}`}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#F43F5E]/85 to-[#E11D48]/85 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(244,63,94,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#E11D48]/95 hover:to-[#BE123C]/95 hover:shadow-[0_10px_24px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
        >
          <Phone size={14} />
          Call
        </a>
      </div>
    </div>
  );
}
