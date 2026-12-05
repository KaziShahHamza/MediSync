// client/src/components/settings/EmergencyContactsSection.jsx

// Renders the emergency contacts section within profile settings in Light/Dark mode.
// Supports adding, editing, and removing up to three emergency contacts.

import { Plus, Trash2 } from "lucide-react";

import PhoneInput from "../common/PhoneInput";
import {
  ProfileInput,
  ProfileSelect,
  ProfileSection,
} from "../profile/ProfileFields";
import { relationOptions } from "../../data/settingsData";

export default function EmergencyContactsSection({
  form,
  footer,
  onAdd,
  onRemove,
  onChange,
}) {
  const emergencyContacts = form.emergencyContacts || [];
  const canAddContact = emergencyContacts.length < 3;

  return (
    <ProfileSection
      title="Emergency Contacts"
      description="People who can be contacted when you need urgent support."
      footer={footer}
    >
      <div className="space-y-3">
        {emergencyContacts.map((contact, index) => (
          <div
            key={contact._id || `emergency-contact-${index}`}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]/50 p-3.5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[var(--color-border)] pb-2.5">
              <h3 className="text-sm font-semibold text-[var(--color-heading)]">
                Emergency Contact {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => onRemove(index)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)]/70 px-2.5 py-1 text-xs font-semibold text-[var(--color-danger)] transition hover:bg-[var(--color-danger-soft)]"
              >
                <Trash2 size={13} />
                Remove
              </button>
            </div>

            <div className="grid gap-3.5 md:grid-cols-2">
              <ProfileSelect
                label="Relation"
                value={contact.relation}
                onChange={(e) => onChange(index, "relation", e.target.value)}
              >
                <option value="">Select relation</option>

                {relationOptions.map((relation) => (
                  <option key={relation} value={relation}>
                    {relation}
                  </option>
                ))}
              </ProfileSelect>

              <ProfileInput
                label="Name"
                value={contact.name}
                onChange={(e) => onChange(index, "name", e.target.value)}
              />

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]">
                  Phone Number
                </label>

                <PhoneInput
                  value={contact.phone}
                  onChange={(value) => onChange(index, "phone", value)}
                  className="input w-full !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                />
              </div>

              <ProfileInput
                label="Email"
                type="email"
                value={contact.email}
                onChange={(e) => onChange(index, "email", e.target.value)}
              />
            </div>
          </div>
        ))}

        {canAddContact && (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[var(--color-primary)]/50 bg-[var(--color-primary-soft)]/40 px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary-soft)]"
          >
            <Plus size={16} />
            Add Emergency Contact
          </button>
        )}

        <p className="text-xs text-[var(--color-muted)]">
          You can add up to 3 emergency contacts. Each contact must have a phone
          number or email address.
        </p>
      </div>
    </ProfileSection>
  );
}
