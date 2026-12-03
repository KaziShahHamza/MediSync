// client/src/components/doctor/chamber/DoctorChamber.jsx

// Displays a doctor's chamber location, contact, fee, days, and visiting time.
// Supports compact and standard display modes with Light and Dark theme tokens.

import {
  Building2,
  CircleDollarSign,
  Clock,
  MapPin,
  Phone,
  Stethoscope,
} from "lucide-react";

import { formatVisitFee } from "../../../utils/doctor/doctorFunctions";

export default function DoctorChamber({ chamber, index = 0, compact = false }) {
  // Avoid rendering when chamber data is unavailable.
  if (!chamber) {
    return null;
  }

  // Normalize optional chamber collections before rendering.
  const visitingDays = chamber.visitingDays || [];
  const visitingTime = chamber.visitingTime || {};

  // Show visiting time only when all required fields are available.
  const hasVisitingTime =
    visitingTime.startHour &&
    visitingTime.startPeriod &&
    visitingTime.endHour &&
    visitingTime.endPeriod;

  // Determine whether a visit fee has been provided.
  const hasVisitFee =
    chamber.visitFee !== null &&
    chamber.visitFee !== undefined &&
    chamber.visitFee !== "";

  return (
    <div
      className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] ${
        compact ? "p-3" : "p-4"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-[var(--color-primary)] shadow-xs">
          <Building2 size={compact ? 16 : 18} />
        </div>

        <div className="min-w-0 flex-1">
          <h4
            className={`font-semibold text-[var(--color-heading)] ${
              compact ? "text-sm" : "text-base"
            }`}
          >
            {chamber.name || `Chamber ${index + 1}`}
          </h4>

          {chamber.district && (
            <p className="mt-0.5 text-xs text-[var(--color-muted)]">
              {chamber.district}
            </p>
          )}
        </div>
      </div>

      <div
        className={`mt-3 space-y-2 text-[var(--color-secondary)] ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        {chamber.address && (
          <div className="flex items-start gap-2">
            <MapPin
              size={compact ? 14 : 16}
              className="mt-0.5 shrink-0 text-[var(--color-muted)]"
            />
            <span>{chamber.address}</span>
          </div>
        )}

        {chamber.phone && (
          <div className="flex items-center gap-2">
            <Phone
              size={compact ? 14 : 16}
              className="shrink-0 text-[var(--color-muted)]"
            />
            <span>{chamber.phone}</span>
          </div>
        )}

        {chamber.serialNumber && (
          <div className="flex items-center gap-2">
            <Stethoscope
              size={compact ? 14 : 16}
              className="shrink-0 text-[var(--color-muted)]"
            />
            <span>Serial: {chamber.serialNumber}</span>
          </div>
        )}

        {hasVisitFee && (
          <div className="flex items-center gap-2">
            <CircleDollarSign
              size={compact ? 14 : 16}
              className="shrink-0 text-[var(--color-muted)]"
            />
            <span>
              Visit fee:{" "}
              <strong className="font-semibold text-[var(--color-heading)]">
                ৳{formatVisitFee(chamber.visitFee)}
              </strong>
            </span>
          </div>
        )}

        {visitingDays.length > 0 && (
          <div className="flex items-start gap-2">
            <Clock
              size={compact ? 14 : 16}
              className="mt-0.5 shrink-0 text-[var(--color-muted)]"
            />

            <div>
              <span>{visitingDays.join(", ")}</span>

              {hasVisitingTime && (
                <span className="ml-1">
                  · {visitingTime.startHour} {visitingTime.startPeriod} –{" "}
                  {visitingTime.endHour} {visitingTime.endPeriod}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {!chamber.address &&
        !chamber.phone &&
        !chamber.serialNumber &&
        !hasVisitFee &&
        visitingDays.length === 0 && (
          <p className="mt-3 text-xs text-[var(--color-muted)]">
            No additional chamber information available.
          </p>
        )}
    </div>
  );
}
