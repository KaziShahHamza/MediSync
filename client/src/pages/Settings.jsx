// client/src/pages/Settings.jsx

// Provides the redesigned Settings workspace with GitHub-style sidebar navigation.
// Connects Appearance, Personal, Medical, Emergency, Blood Donation, and Security sections.

import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Droplets,
  HeartPulse,
  Palette,
  PhoneCall,
  Save,
  Settings as SettingsIcon,
  Shield,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";

import { PageTransition } from "../components/motion/MotionPrimitives";
import AppearanceSection from "../components/settings/AppearanceSection";
import PersonalInfoSection from "../components/settings/PersonalInfoSection";
import MedicalInfoSection from "../components/settings/MedicalInfoSection";
import EmergencyContactsSection from "../components/settings/EmergencyContactsSection";
import BloodDonationSection from "../components/settings/BloodDonationSection";
import ChangePasswordSection from "../components/settings/ChangePasswordSection";

import useSettingsForm from "../hooks/settings/useSettingsForm";

const NAV_ITEMS = [
  { id: "settings-appearance", label: "Appearance", icon: Palette },
  { id: "settings-personal", label: "Personal Info", icon: User },
  { id: "settings-medical", label: "Medical Info", icon: HeartPulse },
  { id: "settings-emergency", label: "Emergency Contacts", icon: PhoneCall },
  { id: "settings-blood", label: "Blood Donation", icon: Droplets },
  { id: "settings-security", label: "Security", icon: Shield },
];

export default function Settings() {
  const [activeSection, setActiveSection] = useState("settings-appearance");

  const {
    userInfo,
    loading,
    form,
    saving,
    saveStatus,
    availableUpazilas,
    handleChange,
    handleHeightChange,
    handleLocationChange,
    toggleIllness,
    toggleOtherIllness,
    toggleAllergy,
    toggleOtherAllergy,
    handleSurgeryChange,
    addSurgery,
    removeSurgery,
    addEmergencyContact,
    removeEmergencyContact,
    handleEmergencyContactChange,
    handleDonationDateChange,
    handleSubmit,
  } = useSettingsForm();

  const sectionSaveFooter = (
    <>
      {saveStatus.type === "success" && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 size={14} />
          {saveStatus.message}
        </span>
      )}

      {saveStatus.type === "error" && (
        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-danger-soft)] px-3 py-1.5 text-xs font-medium text-[var(--color-danger)]">
          <AlertCircle size={14} className="shrink-0" />
          {saveStatus.message}
        </span>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-5 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Save size={15} />
        {saving ? "Saving..." : "Save"}
      </button>
    </>
  );

  // Keeps the left sidebar active item synchronized while scrolling through sections.
  useEffect(() => {
    if (loading) return undefined;

    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0,
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [loading]);

  // Smoothly scrolls to the chosen settings section and highlights it.
  function scrollToSection(sectionId) {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (loading) {
    return (
      <div className="container py-12">
        <p className="text-center text-sm text-[var(--color-muted)]">
          Loading settings...
        </p>
      </div>
    );
  }

  return (
    <PageTransition>
      <main className="container space-y-5 py-6">
        {/* Compact header with View Profile quick link */}
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-sm">
              <SettingsIcon size={21} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--color-heading)]">
                Settings
              </h1>

              <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                Customize appearance, health profile, emergency contacts, and
                account security.
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-heading)] shadow-2xs transition hover:bg-[var(--color-surface-muted)]"
          >
            <User size={15} className="text-[var(--color-primary)]" />
            View Profile
          </Link>
        </header>

        {/* Mobile horizontal quick-jump pills */}
        <nav
          aria-label="Settings sections"
          className="flex gap-1.5 overflow-x-auto pb-1 lg:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                    : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-secondary)]"
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* GitHub / Browser-style sidebar + compact settings content */}
        <div className="grid items-start gap-6 lg:grid-cols-[220px_1fr]">
          <aside className="sticky top-24 hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-[var(--shadow-card)] lg:block">
            <nav aria-label="Settings navigation" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                      isActive
                        ? "bg-[var(--color-primary-soft)] font-semibold text-[var(--color-primary)]"
                        : "text-[var(--color-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)]"
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="space-y-4">
            <div id="settings-appearance" className="scroll-mt-24">
              <AppearanceSection />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div id="settings-personal" className="scroll-mt-24">
                <PersonalInfoSection
                  userInfo={userInfo}
                  form={form}
                  footer={sectionSaveFooter}
                  availableUpazilas={availableUpazilas}
                  onChange={handleChange}
                  onHeightChange={handleHeightChange}
                  onLocationChange={handleLocationChange}
                />
              </div>

              <div id="settings-medical" className="scroll-mt-24">
                <MedicalInfoSection
                  form={form}
                  footer={sectionSaveFooter}
                  onChange={handleChange}
                  onToggleIllness={toggleIllness}
                  onToggleOtherIllness={toggleOtherIllness}
                  onToggleAllergy={toggleAllergy}
                  onToggleOtherAllergy={toggleOtherAllergy}
                  onSurgeryChange={handleSurgeryChange}
                  onAddSurgery={addSurgery}
                  onRemoveSurgery={removeSurgery}
                />
              </div>

              <div id="settings-emergency" className="scroll-mt-24">
                <EmergencyContactsSection
                  form={form}
                  footer={sectionSaveFooter}
                  onAdd={addEmergencyContact}
                  onRemove={removeEmergencyContact}
                  onChange={handleEmergencyContactChange}
                />
              </div>

              <div id="settings-blood" className="scroll-mt-24">
                <BloodDonationSection
                  form={form}
                  footer={sectionSaveFooter}
                  onChange={handleChange}
                  onDonationDateChange={handleDonationDateChange}
                />
              </div>
            </form>

            <div id="settings-security" className="scroll-mt-24">
              <ChangePasswordSection />
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
