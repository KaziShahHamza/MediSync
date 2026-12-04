// client/src/components/settings/MedicalInfoSection.jsx

// Renders medical history settings within the profile form in Light/Dark mode.
// Manages chronic illness checkboxes, allergy checkboxes with "Other" text boxes, and dynamic surgery inputs.

import { Plus, Trash2 } from "lucide-react";

import { ProfileSection, ProfileTextarea } from "../profile/ProfileFields";
import { allergyOptions, illnessOptions } from "../../data/settingsData";

const SURGERY_PLACEHOLDERS = [
  "e.g., Heart surgery (2023)",
  "e.g., Eye operation (2024)",
  "e.g., Appendectomy (2021)",
  "e.g., Knee surgery (2020)",
];

function CheckboxOption({ label, checked, onChange }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-2 text-xs transition sm:text-sm ${
        checked
          ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-heading)]"
          : "border-[var(--color-border)] bg-[var(--color-surface-muted)]/60 text-[var(--color-secondary)] hover:border-[var(--color-border-strong)]"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="shrink-0 accent-[var(--color-primary)]"
      />

      <span>{label}</span>
    </label>
  );
}

export default function MedicalInfoSection({
  form,
  footer,
  onChange,
  onToggleIllness,
  onToggleOtherIllness,
  onToggleAllergy,
  onToggleOtherAllergy,
  onSurgeryChange,
  onAddSurgery,
  onRemoveSurgery,
}) {
  const chronicIllnesses = form.chronicIllnesses || [];
  const selectedAllergies = form.selectedAllergies || [];
  const surgeryList =
    Array.isArray(form.surgeryList) && form.surgeryList.length > 0
      ? form.surgeryList
      : [""];
  const canAddSurgery = surgeryList.length < 10;

  return (
    <ProfileSection
      title="Medical Information"
      description="Important medical history, allergies, and past surgeries."
      footer={footer}
    >
      {/* Chronic illnesses checkboxes + optional Other box */}
      <div>
        <label className="mb-2.5 block text-sm font-medium text-[var(--color-heading)]">
          Chronic Illnesses
        </label>

        <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
          {illnessOptions.map((item) => (
            <CheckboxOption
              key={item}
              label={item}
              checked={chronicIllnesses.includes(item)}
              onChange={() => onToggleIllness(item)}
            />
          ))}

          <CheckboxOption
            label="Other (অন্যান্য)"
            checked={Boolean(form.hasOtherIllness)}
            onChange={onToggleOtherIllness}
          />
        </div>

        {form.hasOtherIllness && (
          <div className="mt-3">
            <ProfileTextarea
              label="Other Chronic Illnesses"
              name="otherIllnesses"
              rows={2}
              placeholder="Write other illnesses separated by commas (e.g., Migraine, PCOS, Fatty Liver)"
              value={form.otherIllnesses}
              onChange={onChange}
            />
          </div>
        )}
      </div>

      {/* Allergies checkboxes + optional Other box */}
      <div className="mt-6">
        <label className="mb-2.5 block text-sm font-medium text-[var(--color-heading)]">
          Allergies
        </label>

        <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
          {allergyOptions.map((item) => (
            <CheckboxOption
              key={item}
              label={item}
              checked={selectedAllergies.includes(item)}
              onChange={() => onToggleAllergy(item)}
            />
          ))}

          <CheckboxOption
            label="Other (অন্যান্য)"
            checked={Boolean(form.hasOtherAllergy)}
            onChange={onToggleOtherAllergy}
          />
        </div>

        {form.hasOtherAllergy && (
          <div className="mt-3">
            <ProfileTextarea
              label="Other Allergies"
              name="otherAllergies"
              rows={2}
              placeholder="Write other allergies separated by commas (e.g., Latex, Brinjal, Sulfa drugs)"
              value={form.otherAllergies}
              onChange={onChange}
            />
          </div>
        )}
      </div>

      {/* Dynamic surgeries inputs (1 to 10 entries) in a compact 2-column grid */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-[var(--color-heading)]">
              Previous Surgeries
            </label>

            <span className="rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-muted)]">
              {surgeryList.length}/10
            </span>
          </div>

          {canAddSurgery && (
            <button
              type="button"
              onClick={onAddSurgery}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-primary)]/40 bg-[var(--color-primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-white"
            >
              <Plus size={13} />
              Add Surgery
            </button>
          )}
        </div>

        <div className="grid gap-2.5 md:grid-cols-2">
          {surgeryList.map((surgery, index) => (
            <div key={`surgery-${index}`} className="flex items-center gap-1.5">
              <input
                type="text"
                value={surgery}
                onChange={(event) => onSurgeryChange(index, event.target.value)}
                placeholder={
                  SURGERY_PLACEHOLDERS[index % SURGERY_PLACEHOLDERS.length]
                }
                aria-label={`Surgery ${index + 1}`}
                className="input w-full !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              />

              {surgeryList.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveSurgery(index)}
                  aria-label={`Remove surgery ${index + 1}`}
                  className="inline-flex h-10 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)]/70 text-[var(--color-danger)] transition hover:bg-[var(--color-danger-soft)]"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </ProfileSection>
  );
}
