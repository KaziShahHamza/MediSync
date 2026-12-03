// client/src/components/settings/MedicalInfoSection.jsx

// Renders medical history settings within the profile form in Light/Dark mode.
// Manages chronic illness selections, allergies, and previous surgeries.

import { ProfileInput, ProfileSection } from "../profile/ProfileFields";
import { illnessOptions } from "../../data/settingsData";

export default function MedicalInfoSection({
  form,
  onChange,
  onToggleIllness,
}) {
  const chronicIllnesses = form.chronicIllnesses || [];

  return (
    <ProfileSection
      title="Medical Information"
      description="Important medical history."
    >
      <label className="mb-2.5 block text-sm font-medium text-[var(--color-heading)]">
        Chronic Illnesses
      </label>

      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
        {illnessOptions.map((item) => {
          const checked = chronicIllnesses.includes(item);

          return (
            <label
              key={item}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition ${
                checked
                  ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-heading)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface-muted)]/60 text-[var(--color-secondary)] hover:border-[var(--color-border-strong)]"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleIllness(item)}
                className="shrink-0 accent-[var(--color-primary)]"
              />

              <span>{item}</span>
            </label>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <ProfileInput
          label="Allergies"
          name="allergies"
          placeholder="e.g., Dust, Cold, Egg, Fish"
          value={form.allergies}
          onChange={onChange}
        />

        <ProfileInput
          label="Surgeries"
          name="surgeries"
          placeholder="e.g., Heart surgery (2020), Eye operation (2024)"
          value={form.surgeries}
          onChange={onChange}
        />
      </div>
    </ProfileSection>
  );
}
