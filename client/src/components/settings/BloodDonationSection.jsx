// client/src/components/settings/BloodDonationSection.jsx

// Renders blood donation settings within the profile form.
// Manages donor availability, contact information, donation date, and compensation preferences.

import PhoneInput from "../common/PhoneInput";
import {
  ProfileSelect,
  ProfileSection,
} from "../profile/ProfileFields";
import { months, years } from "../../data/settingsData";

export default function BloodDonationSection({
  form,
  footer,
  onChange,
  onDonationDateChange,
}) {
  const canSelectCompensation = ["yes", "willingly"].includes(
    form.bloodDonorStatus,
  );

  // Renders donor status and public contact information.
  return (
    <ProfileSection
      title="Blood Donation"
      description="Manage your blood donation availability and contact information."
      footer={footer}
    >
      {/* Donor status, contact, last donation date, and compensation in a compact 2x2 grid */}
      <div className="grid gap-3.5 md:grid-cols-2">
        <ProfileSelect
          label="Are you willing to donate blood?"
          name="bloodDonorStatus"
          value={form.bloodDonorStatus}
          onChange={onChange}
        >
          <option value="">Select</option>
          <option value="yes">Yes, I am available to donate</option>
          <option value="no">No, I do not want to donate</option>
          <option value="willingly">Willingly, when someone needs blood</option>
        </ProfileSelect>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]">
            Contact Number
          </label>

          <PhoneInput
            name="bloodDonationContactNumber"
            value={form.bloodDonationContactNumber}
            onChange={(value) =>
              onChange({
                target: { name: "bloodDonationContactNumber", value },
              })
            }
            placeholder="e.g. 017XXXXXXXX"
            className="input w-full !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          />

          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Shown on the blood donors page when you are available.
          </p>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]">
            Last blood donation
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <select
              value={form.lastBloodDonation.month}
              onChange={(e) => onDonationDateChange("month", e.target.value)}
              className="input w-full !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <option value="">Month</option>

              {months.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>

            <select
              value={form.lastBloodDonation.year}
              onChange={(e) => onDonationDateChange("year", e.target.value)}
              className="input w-full !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <option value="">Year</option>

              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ProfileSelect
          label="Accepts honorarium/travel cost? (সম্মানী/গাড়ি ভাড়া)"
          name="bloodDonationCompensation"
          value={form.bloodDonationCompensation}
          onChange={onChange}
          disabled={!canSelectCompensation}
        >
          <option value="">Select</option>
          <option value="500">Yes</option>
          <option value="none">No</option>
        </ProfileSelect>
      </div>
    </ProfileSection>
  );
}
