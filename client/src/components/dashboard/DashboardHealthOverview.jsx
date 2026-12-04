// client/src/components/dashboard/DashboardHealthOverview.jsx

// Displays the latest blood pressure, blood sugar, and BMI readings in balanced metric cards.
// Uses top accent bars, tinted value panels, and semantic Light/Dark tokens for visual clarity.

import { Activity, ArrowRight, Droplets, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

import {
  InteractiveCard,
  StaggerItem,
  StaggerList,
} from "../motion/MotionPrimitives";
import { formatDateAndTime } from "../../utils/formatDateTime";

// Resolve the most recent timestamp from a single reading or grouped diabetes readings.
function getLatestReadingLabel(reading, fallback) {
  const timestamp = reading?.date || reading?.recordedAt || reading?.createdAt;
  return timestamp ? formatDateAndTime(timestamp) : fallback;
}

function getLatestDiabetesLabel(diabetes) {
  const dates = [
    diabetes?.fasting?.date || diabetes?.fasting?.createdAt,
    diabetes?.postMeal?.date || diabetes?.postMeal?.createdAt,
    diabetes?.random?.date || diabetes?.random?.createdAt,
  ]
    .filter(Boolean)
    .map((d) => new Date(d))
    .filter((d) => !Number.isNaN(d.getTime()))
    .sort((a, b) => b - a);

  return dates.length > 0
    ? formatDateAndTime(dates[0])
    : "Latest reading per measurement type";
}

export default function DashboardHealthOverview({ health }) {
  // Render the main health overview metric grid with a shortcut to full charts.
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="section-title">Health Overview</h2>

        <Link
          to="/health"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-primary-hover)]"
        >
          View Trends
          <ArrowRight size={15} />
        </Link>
      </div>

      <StaggerList className="grid gap-5 md:grid-cols-3">
        <StaggerItem>
          <HealthMetricCard
            title="Blood Pressure"
            badge="Vitals"
            value={
              health.bloodPressure
                ? `${health.bloodPressure.high}/${health.bloodPressure.low}`
                : null
            }
            unit={health.bloodPressure ? "mmHg" : null}
            subtitle={getLatestReadingLabel(
              health.bloodPressure,
              "Latest systolic / diastolic reading"
            )}
            icon={HeartPulse}
            tone="danger"
          />
        </StaggerItem>

        <StaggerItem>
          <HealthMetricCard
            title="Blood Sugar"
            badge="Glucose"
            value={<BloodSugarValue diabetes={health.diabetes} />}
            subtitle={getLatestDiabetesLabel(health.diabetes)}
            icon={Droplets}
            tone="accent"
          />
        </StaggerItem>

        <StaggerItem>
          <HealthMetricCard
            title="BMI"
            badge="Body Index"
            value={health.bmi ? health.bmi.value : null}
            unit={health.bmi ? "kg/m²" : null}
            subtitle={getLatestReadingLabel(
              health.bmi,
              "Latest calculated body mass index"
            )}
            icon={Activity}
            tone="primary"
          />
        </StaggerItem>
      </StaggerList>
    </>
  );
}

// Map semantic tones to theme-aware icon, badge, and top-accent styles.
const TONE_STYLES = {
  primary: {
    icon: "bg-[var(--color-primary-soft)] text-[var(--color-primary)]",
    badge: "bg-[var(--color-primary-soft)] text-[var(--color-primary)]",
    bar: "var(--gradient-brand)",
  },
  accent: {
    icon: "bg-[var(--color-accent-soft)] text-[var(--color-accent)]",
    badge: "bg-[var(--color-accent-soft)] text-[var(--color-accent)]",
    bar: "linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)",
  },
  danger: {
    icon: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
    badge: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
    bar: "var(--gradient-urgent)",
  },
};

// Render one balanced health metric card with centered value panel.
function HealthMetricCard({
  title,
  badge,
  value,
  unit,
  subtitle,
  icon: Icon,
  tone,
}) {
  const styles = TONE_STYLES[tone] || TONE_STYLES.primary;

  return (
    <InteractiveCard className="card relative flex h-full flex-col justify-between overflow-hidden p-5 hover:border-[var(--color-border-accent)]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundImage: styles.bar }}
      />
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
            >
              <Icon size={18} />
            </div>
            <h3 className="text-sm font-semibold text-[var(--color-heading)]">
              {title}
            </h3>
          </div>

          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles.badge}`}
          >
            {badge}
          </span>
        </div>

        <div className="my-4 flex min-h-[76px] items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-3 text-center">
          {value ? (
            typeof value === "string" || typeof value === "number" ? (
              <div className="flex items-baseline justify-center gap-1.5">
                <span className="text-3xl font-bold tracking-tight tabular-nums text-[var(--color-heading)]">
                  {value}
                </span>
                {unit && (
                  <span className="text-xs font-semibold text-[var(--color-muted)]">
                    {unit}
                  </span>
                )}
              </div>
            ) : (
              value
            )
          ) : (
            <span className="text-sm font-medium text-[var(--color-muted)]">
              No reading logged yet
            </span>
          )}
        </div>

        {subtitle && (
          <p className="text-center text-xs text-[var(--color-muted)]">
            {subtitle}
          </p>
        )}
      </div>
    </InteractiveCard>
  );
}

// Format the available fasting, post-meal, and random glucose readings.
function BloodSugarValue({ diabetes }) {
  // Avoid rendering an empty blood sugar section when no readings exist.
  if (
    !diabetes ||
    (!diabetes.fasting && !diabetes.postMeal && !diabetes.random)
  ) {
    return null;
  }

  // Render only the blood sugar measurement types that are available.
  return (
    <div className="w-full space-y-1.5 text-left text-xs">
      {diabetes.fasting && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-[var(--color-surface)] px-2.5 py-1.5 shadow-2xs">
          <span className="font-medium text-[var(--color-muted)]">Fasting</span>
          <span className="font-bold tabular-nums text-[var(--color-heading)]">
            {diabetes.fasting.glucose} mg/dL
          </span>
        </div>
      )}

      {diabetes.postMeal && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-[var(--color-surface)] px-2.5 py-1.5 shadow-2xs">
          <span className="font-medium text-[var(--color-muted)]">
            2h Post-Meal
          </span>
          <span className="font-bold tabular-nums text-[var(--color-heading)]">
            {diabetes.postMeal.glucose} mg/dL
          </span>
        </div>
      )}

      {diabetes.random && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-[var(--color-surface)] px-2.5 py-1.5 shadow-2xs">
          <span className="font-medium text-[var(--color-muted)]">Random</span>
          <span className="font-bold tabular-nums text-[var(--color-heading)]">
            {diabetes.random.glucose} mg/dL
          </span>
        </div>
      )}
    </div>
  );
}
