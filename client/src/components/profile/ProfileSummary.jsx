// client/src/components/profile/ProfileSummary.jsx

// Displays a compact, dark-mode-aware summary of the user's health profile.
// Integrates inline profile photo upload/removal and Emergency Card PDF export.

import { Camera, Droplets, Mail, Phone, Trash2 } from "lucide-react";

import EmergencyCardExport from "./EmergencyCardExport";

function InfoItem({ label, value, full = false }) {
  return (
    <div
      className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2.5 ${
        full ? "sm:col-span-2" : ""
      }`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-medium text-[var(--color-heading)]">
        {value || "-"}
      </p>
    </div>
  );
}

function formatDonationDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatDonorStatus(value) {
  switch (value) {
    case "yes":
      return "Yes, available";
    case "willingly":
      return "Willingly when needed";
    case "no":
      return "No";
    default:
      return "-";
  }
}

function formatCompensation(value) {
  switch (value) {
    case "500":
      return "Yes";
    case "1000":
      return "1000 Tk";
    case "none":
      return "No";
    default:
      return "-";
  }
}

function formatLocation(location) {
  if (!location) return "-";
  return (
    [location.streetAddress, location.upazila, location.district]
      .filter(Boolean)
      .join(", ") || "-"
  );
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString();
}

function parseAllergyList(value) {
  if (!value || typeof value !== "string") return [];
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ProfileSummary({
  userInfo,
  profile,
  photoLoading = false,
  fileInputRef,
  onPhotoSelect,
  onRemovePhoto,
}) {
  const height = profile?.height;
  const heightValue = height?.feet
    ? `${height.feet} ft ${height.inches || 0} in`
    : "-";

  const emergencyContacts = profile?.emergencyContacts || [];
  const location = profile?.location || {};
  const hasPhoto = Boolean(userInfo?.profilePhotoUrl);

  return (
    <div className="space-y-4">
      {/* Merged Identity + Profile Photo Controls + Emergency Card hero */}
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              {hasPhoto ? (
                <img
                  src={userInfo.profilePhotoUrl}
                  alt={`${userInfo?.name || "User"} profile`}
                  className="h-20 w-20 rounded-2xl border-2 border-[var(--color-border)] object-cover shadow-sm"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-2xl font-bold text-white shadow-sm">
                  {userInfo?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-lg font-bold text-[var(--color-heading)] sm:text-xl">
                  {userInfo?.name || "MediSync User"}
                </h2>

                {profile?.bloodGroup && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-danger-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-danger)]">
                    <Droplets size={12} />
                    {profile.bloodGroup}
                  </span>
                )}
              </div>

              {userInfo?.username && (
                <p className="text-xs text-[var(--color-muted)] sm:text-sm">
                  @{userInfo.username}
                </p>
              )}

              {userInfo?.email && (
                <p className="mt-0.5 truncate text-xs text-[var(--color-secondary)]">
                  {userInfo.email}
                </p>
              )}
            </div>
          </div>

          {/* Inline photo upload / remove controls */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={onPhotoSelect}
              disabled={photoLoading}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef?.current?.click()}
              disabled={photoLoading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-heading)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-50"
            >
              <Camera size={14} />
              {photoLoading
                ? "Uploading..."
                : hasPhoto
                  ? "Change Photo"
                  : "Upload Photo"}
            </button>

            {hasPhoto && (
              <button
                type="button"
                onClick={onRemovePhoto}
                disabled={photoLoading}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)]/60 px-3 py-2 text-xs font-semibold text-[var(--color-danger)] transition hover:bg-[var(--color-danger-soft)] disabled:opacity-50"
              >
                <Trash2 size={14} />
                Remove
              </button>
            )}
          </div>
        </div>

        <EmergencyCardExport userInfo={userInfo} profile={profile} />
      </section>

      {/* Personal information */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
          Personal Information
        </h3>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem label="Date of Birth" value={formatDate(profile?.dob)} />
          <InfoItem label="Gender" value={profile?.gender} />
          <InfoItem label="Height" value={heightValue} />
          <InfoItem label="Blood Group" value={profile?.bloodGroup} />
          <InfoItem
            label="Present Location"
            value={formatLocation(location)}
            full
          />
        </div>
      </section>

      {/* Medical information */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
          Medical Information
        </h3>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2.5 sm:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Chronic Illnesses
            </p>

            {profile?.chronicIllnesses?.length ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profile.chronicIllnesses.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-primary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-sm text-[var(--color-muted)]">None</p>
            )}
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2.5 sm:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Allergies
            </p>

            {parseAllergyList(profile?.allergies).length ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {parseAllergyList(profile.allergies).map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[var(--color-danger-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-danger)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-sm text-[var(--color-muted)]">None</p>
            )}
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2.5 sm:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Previous Surgeries
            </p>

            {parseAllergyList(profile?.surgeries).length ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {parseAllergyList(profile.surgeries).map((item, index) => (
                  <span
                    key={`${item}-${index}`}
                    className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-heading)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-sm text-[var(--color-muted)]">None</p>
            )}
          </div>
        </div>
      </section>

      {/* Emergency contacts */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
          Emergency Contacts
        </h3>

        {emergencyContacts.length ? (
          <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
            {emergencyContacts.map((contact, index) => (
              <div
                key={`${contact.phone || contact.email || "contact"}-${index}`}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                  {contact.relation || `Contact ${index + 1}`}
                </p>

                <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                  {contact.name || "-"}
                </p>

                {contact.phone && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--color-secondary)]">
                    <Phone size={12} className="text-[var(--color-muted)]" />
                    {contact.phone}
                  </p>
                )}

                {contact.email && (
                  <p className="mt-1 flex items-center gap-1.5 break-all text-xs text-[var(--color-secondary)]">
                    <Mail size={12} className="text-[var(--color-muted)]" />
                    {contact.email}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5">
            <p className="text-sm text-[var(--color-muted)]">
              No emergency contacts added yet.
            </p>
          </div>
        )}
      </section>

      {/* Blood donation */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
          Blood Donation
        </h3>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem
            label="Donor Status"
            value={formatDonorStatus(profile?.bloodDonorStatus)}
          />
          <InfoItem
            label="Travel Cost (সম্মানী)"
            value={formatCompensation(profile?.bloodDonationCompensation)}
          />
          <InfoItem
            label="Last Donation"
            value={formatDonationDate(profile?.lastBloodDonation)}
          />
          <InfoItem
            label="Contact Number"
            value={profile?.bloodDonationContactNumber}
          />
        </div>
      </section>
    </div>
  );
}
