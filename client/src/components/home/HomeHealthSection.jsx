// client/src/components/home/HomeHealthSection.jsx

// Renders the homepage health tracking showcase with a clean trend visual.
// Highlights BMI, Blood Pressure, and Blood Sugar tracking in Light and Dark modes.

import { m as Motion } from "motion/react";
import { Activity, Droplets, Scale, TrendingUp } from "lucide-react";

import { FadeInSection, InteractiveCard } from "../motion/MotionPrimitives";
import { EASE_STANDARD, MOTION_DURATION } from "../motion/motionTokens";

const METRIC_CARDS = [
  {
    label: "BMI Tracking",
    value: "22.4",
    note: "Healthy",
    icon: Scale,
  },
  {
    label: "Blood Pressure",
    value: "118/76",
    note: "mmHg",
    icon: Activity,
  },
  {
    label: "Blood Sugar",
    value: "5.4",
    note: "mmol/L",
    icon: Droplets,
  },
];

const TREND_BARS = [46, 58, 52, 68, 64, 78, 74, 86];

export default function HomeHealthSection() {
  return (
    <FadeInSection className="container py-16 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left description and metric tiles */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
            Vitals & Trends
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
            Monitor your health trends clearly
          </h2>

          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
            Track key indicators over time and export clean PDF summaries before
            your next doctor visit.
          </p>

          <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
            {METRIC_CARDS.map(({ label, value, note, icon: Icon }) => (
              <InteractiveCard
                key={label}
                className="glass-surface rounded-2xl border p-4 transition-colors hover:border-sky-300/80 dark:hover:border-sky-500/40"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-sky-100/80 text-blue-600 dark:from-blue-500/20 dark:to-sky-500/15 dark:text-sky-400">
                  <Icon size={18} />
                </span>
                <p className="mt-3 text-lg font-bold text-slate-900 dark:text-slate-50">
                  {value}
                </p>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {label}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                  {note}
                </p>
              </InteractiveCard>
            ))}
          </div>
        </div>

        {/* Right visual trend card */}
        <div className="lg:col-span-6">
          <div className="glass-surface rounded-2xl border p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  Weekly Health Consistency
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Vitals logged & medication adherence
                </p>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-blue-600 dark:bg-sky-500/15 dark:text-sky-300">
                <TrendingUp size={14} />
                +12%
              </span>
            </div>

            {/* Animated bar trend visualization */}
            <div className="mt-8 flex h-44 items-end justify-between gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 px-4 pb-4 pt-6 dark:border-slate-700/80 dark:bg-slate-900/50">
              {TREND_BARS.map((height, index) => {
                const isLatest = index === TREND_BARS.length - 1;

                return (
                  <div
                    key={index}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div className="flex h-32 w-full items-end">
                      <Motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: MOTION_DURATION.slow,
                          delay: index * 0.04,
                          ease: EASE_STANDARD,
                        }}
                        className={`w-full rounded-t-lg ${
                          isLatest
                            ? "shadow-sm shadow-blue-500/25"
                            : "bg-sky-300/80 dark:bg-sky-500/45"
                        }`}
                        style={
                          isLatest
                            ? { backgroundImage: "var(--gradient-brand)" }
                            : undefined
                        }
                      />
                    </div>
                    <span
                      className={`text-[10px] font-medium ${
                        isLatest
                          ? "font-semibold text-blue-600 dark:text-sky-400"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      W{index + 1}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}
