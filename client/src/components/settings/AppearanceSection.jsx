// client/src/components/settings/AppearanceSection.jsx

// Renders the Appearance theme selector (Light / Dark) inside Settings.
// Connects directly to ThemeContext for instant, persisted theme switching.

import { Check, Moon, Palette, Sun } from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light",
    description: "Crisp clinical light surfaces (Default)",
    icon: Sun,
    previewBg: "bg-[#F8FAFC]",
    previewCard: "bg-white border-slate-200",
    previewAccent: "bg-[#2563EB]",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Deep slate canvas with charcoal cards",
    icon: Moon,
    previewBg: "bg-[#0F172A]",
    previewCard: "bg-[#1E293B] border-slate-700",
    previewAccent: "bg-[#38BDF8]",
  },
];

export default function AppearanceSection() {
  const { theme, setTheme } = useTheme();

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <Palette size={19} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-heading)]">
            Appearance
          </h2>

          <p className="mt-0.5 text-sm text-[var(--color-muted)]">
            Choose how MediSync looks on this device. Your preference is saved
            automatically.
          </p>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {THEME_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = theme === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setTheme(option.id)}
              aria-pressed={isSelected}
              className={`group flex flex-col gap-3 rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)]/60 ring-2 ring-[var(--color-primary)]/20"
                  : "border-[var(--color-border)] bg-[var(--color-surface-muted)]/50 hover:border-[var(--color-border-strong)]"
              }`}
            >
              {/* Mini UI preview swatch */}
              <div
                className={`flex h-16 w-full items-center gap-2.5 rounded-xl border border-[var(--color-border)] p-3 ${option.previewBg}`}
              >
                <div
                  className={`h-8 w-8 shrink-0 rounded-lg ${option.previewAccent}`}
                />

                <div
                  className={`flex flex-1 flex-col gap-1.5 rounded-lg border p-2 ${option.previewCard}`}
                >
                  <div className="h-2 w-2/3 rounded-full bg-slate-400/50" />
                  <div className="h-1.5 w-1/2 rounded-full bg-slate-400/30" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon
                    size={16}
                    className={
                      isSelected
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-muted)]"
                    }
                  />

                  <span className="text-sm font-semibold text-[var(--color-heading)]">
                    {option.label}
                  </span>
                </div>

                {isSelected && (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                    <Check size={12} strokeWidth={3} />
                  </span>
                )}
              </div>

              <p className="text-xs text-[var(--color-muted)]">
                {option.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
