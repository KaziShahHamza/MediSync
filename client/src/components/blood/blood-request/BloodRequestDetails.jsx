// client/src/components/blood/blood-request/BloodRequestDetails.jsx

// Renders compact blood requirement, contact, and notes sections in Light/Dark mode.
// Keeps request-specific input sections separate from location and hospital logic.

import { Droplets, Phone, ShieldCheck } from "lucide-react";

import NumberInput from "../../common/NumberInput";
import PhoneInput from "../../common/PhoneInput";
import { LIMITS } from "../../../constants/validationLimits";
import { BLOOD_GROUPS } from "../../../utils/blood/bloodRequestHelpers";

export default function BloodRequestDetails({
  user,
  requestForm,
  onRequestChange,
}) {
  return (
    <div className="space-y-4">
      {!user && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border-accent)] bg-[var(--color-primary-soft)] p-3.5">
          <ShieldCheck
            size={18}
            className="mt-0.5 shrink-0 text-[var(--color-primary)]"
          />

          <p className="text-xs leading-relaxed text-[var(--color-heading)]">
            <strong className="font-semibold text-[var(--color-primary)]">
              No account required:
            </strong>{" "}
            After posting, you will receive a private token to edit or delete
            your request.
          </p>
        </div>
      )}

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]/50 p-3.5 sm:p-4">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
            <Droplets size={16} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--color-heading)]">
              Blood Requirement
            </h3>
            <p className="text-xs text-[var(--color-muted)]">
              Group, bags, urgency, and travel cost
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="request-blood-group"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              Blood Group{" "}
              <span className="font-normal text-[var(--color-muted)]">
                (required)
              </span>
            </label>

            <select
              id="request-blood-group"
              name="bloodGroup"
              value={requestForm.bloodGroup}
              onChange={onRequestChange}
              className="input py-2 text-sm"
              required
            >
              <option value="">Select</option>

              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="bags-needed"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              Bags Needed{" "}
              <span className="font-normal text-[var(--color-muted)]">
                (required)
              </span>
            </label>

            <NumberInput
              id="bags-needed"
              name="bagsNeeded"
              max={LIMITS.blood.bagsNeeded.max}
              decimals={LIMITS.blood.bagsNeeded.decimals}
              value={requestForm.bagsNeeded}
              onChange={(value) =>
                onRequestChange({ target: { name: "bagsNeeded", value } })
              }
              className="input py-2 text-sm"
              required
            />
          </div>

          <div>
            <label
              htmlFor="needed-within-days"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              Needed Within
            </label>

            <select
              id="needed-within-days"
              name="neededWithinDays"
              value={requestForm.neededWithinDays}
              onChange={onRequestChange}
              className="input py-2 text-sm"
            >
              <option value="">Timeframe</option>

              {Array.from({ length: 7 }, (_, index) => {
                const days = index + 1;

                return (
                  <option key={days} value={days}>
                    {days} day{days !== 1 ? "s" : ""}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label
              htmlFor="compensation-offered"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              Travel Cost?
            </label>

            <select
              id="compensation-offered"
              name="compensationOffered"
              value={requestForm.compensationOffered}
              onChange={onRequestChange}
              className="input py-2 text-sm"
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]/50 p-3.5 sm:p-4">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <Phone size={16} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--color-heading)]">
              Contact & Notes
            </h3>
            <p className="text-xs text-[var(--color-muted)]">
              Donors will call this number directly
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              Contact Phone{" "}
              <span className="font-normal text-[var(--color-muted)]">
                (required)
              </span>
            </label>

            <PhoneInput
              id="contact-phone"
              name="contactPhone"
              value={requestForm.contactPhone}
              onChange={(value) =>
                onRequestChange({ target: { name: "contactPhone", value } })
              }
              className="input py-2 text-sm"
              required
            />
          </div>

          <div>
            <label
              htmlFor="requester-name"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              Requester Name
            </label>

            <input
              id="requester-name"
              name="requesterName"
              type="text"
              value={requestForm.requesterName}
              onChange={onRequestChange}
              className="input py-2 text-sm"
              placeholder="e.g. Rahim Uddin"
              maxLength="50"
            />
          </div>
        </div>

        <div className="mt-3">
          <label
            htmlFor="request-notes"
            className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
          >
            Additional Notes
          </label>

          <textarea
            id="request-notes"
            name="notes"
            rows={2}
            value={requestForm.notes}
            onChange={onRequestChange}
            className="input resize-none py-2 text-sm"
            placeholder="Any helpful details for donors (ward, patient info)..."
            maxLength="1000"
          />
        </div>
      </div>
    </div>
  );
}
