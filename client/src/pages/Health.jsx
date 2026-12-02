// client/src/pages/Health.jsx

// Renders the health tracking workspace with interactive tracker tabs and a live vitals strip.
// Prevents vertical stacking clutter while keeping all vitals forms and dark-mode charts accessible.

import { useMemo, useState } from "react";
import { Activity, Droplets, HeartPulse, LayoutGrid, Scale } from "lucide-react";

import useHealthLogs from "../hooks/useHealthLogs";
import { useLifestyle } from "../context/LifestyleContext";
import { useProfile } from "../context/ProfileContext";

import { PageTransition } from "../components/motion/MotionPrimitives";
import LifestyleScoreCard from "../components/health/LifestyleScoreCard";
import LifestyleScoreChart from "../components/health/charts/LifestyleScoreChart";
import BMIForm from "../components/health/forms/BMIForm";
import BMIChart from "../components/health/charts/BMIChart";
import BloodPressureForm from "../components/health/forms/BloodPressureForm";
import BloodPressureChart from "../components/health/charts/BloodPressureChart";
import BloodSugarForm from "../components/health/forms/BloodSugarForm";
import BloodSugarChart from "../components/health/charts/BloodSugarChart";

const TABS = [
  { id: "bp", label: "Blood Pressure", icon: HeartPulse },
  { id: "sugar", label: "Blood Sugar", icon: Droplets },
  { id: "bmi", label: "BMI", icon: Scale },
  { id: "lifestyle", label: "Lifestyle", icon: Activity },
  { id: "all", label: "All", icon: LayoutGrid },
];

// Provides tabbed health metric forms, dark-mode-aware charts, and quick latest-vitals summary.
export default function Health() {
  const { logs, addLog } = useHealthLogs();
  const { profile } = useProfile();
  const { assessments, latestAssessment } = useLifestyle();
  const [activeTab, setActiveTab] = useState("bp");

  // Derive the latest reading for each tracker to populate the top summary strip.
  const latestMetrics = useMemo(() => {
    const safeLogs = logs || [];
    const latestBP = [...safeLogs].reverse().find((log) => log.type === "bp");
    const latestSugar = [...safeLogs]
      .reverse()
      .find((log) => log.type === "diabetes" && log.glucose != null);
    const latestWeight = [...safeLogs]
      .reverse()
      .find((log) => log.type === "weight" && log.weight != null);

    const feet = Number(profile?.height?.feet) || 0;
    const inches = Number(profile?.height?.inches) || 0;
    const heightMeters = (feet * 12 + inches) * 0.0254;
    const latestBMI =
      latestWeight && heightMeters > 0
        ? (Number(latestWeight.weight) / (heightMeters * heightMeters)).toFixed(1)
        : null;

    return {
      bp: latestBP ? `${latestBP.High}/${latestBP.Low}` : "--",
      sugar: latestSugar ? `${latestSugar.glucose}` : "--",
      bmi: latestBMI || "--",
      lifestyle:
        latestAssessment?.totalScore != null
          ? `${latestAssessment.totalScore}/100`
          : "--",
    };
  }, [logs, profile, latestAssessment]);

  const showSection = (id) => activeTab === "all" || activeTab === id;

  return (
    <PageTransition className="container py-5 sm:py-6 space-y-6">
      {/* Compact page header with segmented tracker tabs. */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:px-6 sm:py-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <HeartPulse size={22} />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-tight text-[var(--color-heading)] sm:text-2xl">
                Health Tracking
              </h1>
              <p className="truncate text-xs text-[var(--color-muted)] sm:text-sm">
                Log vitals, review trends, and monitor your personal health history.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Health tracking categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-1"
          >
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--color-surface)] text-[var(--color-primary)] shadow-xs"
                      : "text-[var(--color-muted)] hover:text-[var(--color-heading)]"
                  }`}
                >
                  <Icon size={14} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive latest-vitals summary strip for one-click switching. */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <SummaryStatTile
          label="Blood Pressure"
          value={latestMetrics.bp}
          unit={latestMetrics.bp !== "--" ? "mmHg" : ""}
          icon={HeartPulse}
          active={activeTab === "bp"}
          tone="danger"
          onClick={() => setActiveTab("bp")}
        />
        <SummaryStatTile
          label="Blood Sugar"
          value={latestMetrics.sugar}
          unit={latestMetrics.sugar !== "--" ? "mmol/L" : ""}
          icon={Droplets}
          active={activeTab === "sugar"}
          tone="accent"
          onClick={() => setActiveTab("sugar")}
        />
        <SummaryStatTile
          label="BMI"
          value={latestMetrics.bmi}
          unit={latestMetrics.bmi !== "--" ? "kg/m²" : ""}
          icon={Scale}
          active={activeTab === "bmi"}
          tone="primary"
          onClick={() => setActiveTab("bmi")}
        />
        <SummaryStatTile
          label="Lifestyle Score"
          value={latestMetrics.lifestyle}
          unit=""
          icon={Activity}
          active={activeTab === "lifestyle"}
          tone="primary"
          onClick={() => setActiveTab("lifestyle")}
        />
      </section>

      {/* Active tracker panels. */}
      <div className="space-y-8">
        {showSection("bp") && (
          <section>
            {activeTab === "all" && (
              <div className="mb-4 flex items-center gap-2.5">
                <HeartPulse size={20} className="text-[var(--color-danger)]" />
                <h2 className="section-title">Blood Pressure</h2>
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
              <BloodPressureForm onAdd={addLog} />
              <BloodPressureChart logs={logs} />
            </div>
          </section>
        )}

        {showSection("sugar") && (
          <section>
            {activeTab === "all" && (
              <div className="mb-4 flex items-center gap-2.5">
                <Droplets size={20} className="text-[var(--color-accent)]" />
                <h2 className="section-title">Blood Sugar</h2>
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
              <BloodSugarForm onAdd={addLog} />
              <BloodSugarChart logs={logs} />
            </div>
          </section>
        )}

        {showSection("bmi") && (
          <section>
            {activeTab === "all" && (
              <div className="mb-4 flex items-center gap-2.5">
                <Scale size={20} className="text-[var(--color-primary)]" />
                <h2 className="section-title">BMI Tracking</h2>
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
              <BMIForm onAdd={addLog} />
              <BMIChart logs={logs} height={profile?.height} />
            </div>
          </section>
        )}

        {showSection("lifestyle") && (
          <section>
            {activeTab === "all" && (
              <div className="mb-4 flex items-center gap-2.5">
                <Activity size={20} className="text-[var(--color-primary)]" />
                <h2 className="section-title">Lifestyle Score</h2>
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
              <LifestyleScoreCard assessment={latestAssessment} />
              <LifestyleScoreChart assessments={assessments} />
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  );
}

const STAT_TONES = {
  primary: "bg-[var(--color-primary-soft)] text-[var(--color-primary)]",
  accent: "bg-[var(--color-accent-soft)] text-[var(--color-accent)]",
  danger: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
};

// Interactive summary stat tile that highlights and selects the corresponding tracker tab.
function SummaryStatTile({
  label,
  value,
  unit,
  icon: Icon,
  active,
  tone,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition sm:p-4 ${
        active
          ? "border-[var(--color-primary)] bg-[var(--color-panel)] shadow-xs"
          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-accent)]"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${STAT_TONES[tone] || STAT_TONES.primary}`}
      >
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-[var(--color-muted)]">
          {label}
        </p>
        <p className="mt-0.5 flex items-baseline gap-1 text-lg font-bold tabular-nums text-[var(--color-heading)] sm:text-xl">
          <span>{value}</span>
          {unit && (
            <span className="text-[11px] font-medium text-[var(--color-muted)]">
              {unit}
            </span>
          )}
        </p>
      </div>
    </button>
  );
}
