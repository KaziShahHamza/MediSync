// client/src/pages/Profile.jsx

// Renders the redesigned user profile page with inline photo management.
// Uses an inline status banner and ConfirmDeleteModal instead of browser alerts.

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Settings, User } from "lucide-react";
import { Link } from "react-router-dom";

import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import { PageTransition } from "../components/motion/MotionPrimitives";
import ProfileSummary from "../components/profile/ProfileSummary";
import { useProfile } from "../context/ProfileContext";
import useProfilePhoto from "../hooks/settings/useProfilePhoto";

export default function Profile() {
  const { profile, userInfo, setUserInfo, loading } = useProfile();
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoStatus, setPhotoStatus] = useState(null);
  const [removeModalOpen, setRemoveModalOpen] = useState(false);
  const fileInputRef = useRef(null);

  const { handlePhotoSelect, handleRemovePhoto } = useProfilePhoto({
    userInfo,
    setUserInfo,
    setPhotoLoading,
    fileInputRef,
    onStatus: setPhotoStatus,
  });

  // Auto-dismisses the inline photo status banner after 3.5 seconds.
  useEffect(() => {
    if (!photoStatus) return undefined;
    const timer = setTimeout(() => setPhotoStatus(null), 3500);
    return () => clearTimeout(timer);
  }, [photoStatus]);

  async function confirmRemovePhoto() {
    await handleRemovePhoto();
    setRemoveModalOpen(false);
  }

  if (loading) {
    return (
      <div className="container-profile-setting-page py-8">
        <div className="skeleton-card flex flex-col items-center justify-center space-y-3">
          <div className="skeleton-title" />
          <div className="skeleton-text max-w-xs" />
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
      <main className="container-profile-setting-page space-y-5 py-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-sm">
              <User size={21} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--color-heading)]">
                My Profile
              </h1>

              <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                Manage your profile photo, Emergency Card, and saved health
                details.
              </p>
            </div>
          </div>

          <Link
            to="/settings"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-heading)] shadow-2xs transition hover:bg-[var(--color-surface-muted)]"
          >
            <Settings size={15} className="text-[var(--color-primary)]" />
            Edit in Settings
          </Link>
        </header>

        {photoStatus && (
          <div
            role="status"
            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
              photoStatus.type === "error"
                ? "border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] text-[var(--color-danger)]"
                : "border-[var(--color-success)]/30 bg-[var(--color-success-soft)] text-[var(--color-success)]"
            }`}
          >
            {photoStatus.type === "error" ? (
              <AlertCircle size={17} className="shrink-0" />
            ) : (
              <CheckCircle2 size={17} className="shrink-0" />
            )}
            <span>{photoStatus.text}</span>
          </div>
        )}

        <ProfileSummary
          userInfo={userInfo}
          profile={profile}
          photoLoading={photoLoading}
          fileInputRef={fileInputRef}
          onPhotoSelect={handlePhotoSelect}
          onRemovePhoto={() => setRemoveModalOpen(true)}
        />

        <ConfirmDeleteModal
          open={removeModalOpen}
          title="Remove Profile Photo?"
          message="Are you sure you want to remove your profile photo? You can upload a new one anytime."
          confirmLabel="Remove Photo"
          loading={photoLoading}
          onConfirm={confirmRemovePhoto}
          onCancel={() => setRemoveModalOpen(false)}
        />
      </main>
    </PageTransition>
  );
}
