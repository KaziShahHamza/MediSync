// client/src/components/settings/ChangePasswordSection.jsx

// Renders the authenticated password update form in account settings.
// Validates password rules client-side and submits to PATCH /api/auth/password.

import { useState } from "react";
import { Lock } from "lucide-react";

import { ProfileInput, ProfileSection } from "../profile/ProfileFields";
import apiClient from "../../utils/apiClient";
import { validateChangePasswordForm } from "../../utils/auth/authValidation";

const INITIAL_FORM = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function ChangePasswordSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const validation = validateChangePasswordForm(form);

    if (Object.keys(validation.errors).length > 0) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSaving(true);

    try {
      const data = await apiClient("/api/auth/password", {
        method: "PATCH",
        body: {
          currentPassword: validation.values.currentPassword,
          newPassword: validation.values.newPassword,
        },
        skipUnauthorizedEvent: true,
      });

      setForm(INITIAL_FORM);
      setSuccess(data?.message || "Password updated successfully.");
    } catch (err) {
      const nextFieldErrors = Object.fromEntries(
        (err?.errors || []).map(({ field, message }) => [field, message]),
      );

      if (Object.keys(nextFieldErrors).length > 0) {
        setFieldErrors(nextFieldErrors);
      }

      setError(err?.message || "Failed to update password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <ProfileSection
        title="Account Security"
        description="Update your password to keep your MediSync account secure."
      >
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <ProfileInput
              label="Current Password"
              type="password"
              name="currentPassword"
              value={form.currentPassword}
              onChange={handleChange}
              autoComplete="current-password"
              placeholder="Enter current password"
              required
            />
            {fieldErrors.currentPassword && (
              <p className="mt-1 text-sm text-red-600">
                {fieldErrors.currentPassword}
              </p>
            )}
          </div>

          <div>
            <ProfileInput
              label="New Password"
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              required
            />
            {fieldErrors.newPassword && (
              <p className="mt-1 text-sm text-red-600">
                {fieldErrors.newPassword}
              </p>
            )}
          </div>

          <div>
            <ProfileInput
              label="Confirm New Password"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              placeholder="Re-enter new password"
              required
            />
            {fieldErrors.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Lock size={16} />
            {saving ? "Updating..." : "Update Password"}
          </button>
        </div>
      </ProfileSection>
    </form>
  );
}
