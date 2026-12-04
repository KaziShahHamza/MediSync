// client/src/components/dashboard/DashboardHeader.jsx

// Renders a compact, dynamic time-of-day hero greeting card with live clock, date, and daily tip.
// Adapts ambient gradients, icons, and subtle motion across Morning, Afternoon, Evening, and Night.

import { useState } from "react";
import { m as Motion } from "motion/react";
import {
  Calendar,
  MoonStar,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
} from "lucide-react";

import { getDailyHealthTip } from "../../data/dashboard/dailyHealthTips";
import { formatOrdinalDate, formatTime12h } from "../../utils/formatDateTime";

const PERIOD_THEMES = {
  Morning: {
    icon: Sunrise,
    label: "Morning Check-in",
    gradient:
      "from-amber-400/18 via-sky-400/12 to-blue-600/10 dark:from-amber-500/18 dark:via-sky-500/12 dark:to-blue-700/15",
    orb: "bg-amber-400/22 dark:bg-amber-400/15",
    iconBadge:
      "border border-amber-400/35 bg-gradient-to-br from-amber-400/30 to-orange-500/25 text-amber-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md backdrop-saturate-150 dark:border-amber-300/25 dark:from-amber-400/25 dark:to-orange-500/20 dark:text-amber-300",
    pill: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    nameGradient:
      "from-amber-600/95 via-orange-500/85 to-rose-500/80 dark:from-amber-200/95 dark:via-orange-300/85 dark:to-rose-300/75 dark:drop-shadow-[0_2px_12px_rgba(251,191,36,0.28)]",
    spotlight: "rgba(245, 158, 11, 0.13), rgba(251, 146, 60, 0.06) 45%",
    ribbon: "from-amber-400/18 via-orange-300/14 to-sky-300/12",
    glint: "text-amber-500/65 dark:text-amber-300/70",
    glintSymbols: ["☀", "✦"],
  },
  Afternoon: {
    icon: Sun,
    label: "Afternoon Pulse",
    gradient:
      "from-sky-400/20 via-blue-500/12 to-cyan-400/10 dark:from-sky-500/18 dark:via-blue-600/14 dark:to-cyan-500/10",
    orb: "bg-sky-400/22 dark:bg-sky-400/15",
    iconBadge:
      "border border-sky-400/35 bg-gradient-to-br from-blue-500/25 to-sky-400/30 text-blue-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md backdrop-saturate-150 dark:border-sky-300/25 dark:from-blue-500/25 dark:to-sky-400/25 dark:text-sky-300",
    pill: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    nameGradient:
      "from-blue-600/95 via-sky-500/85 to-teal-400/80 dark:from-sky-200/95 dark:via-cyan-300/85 dark:to-teal-300/75 dark:drop-shadow-[0_2px_12px_rgba(56,189,248,0.3)]",
    spotlight: "rgba(14, 165, 233, 0.13), rgba(56, 189, 248, 0.06) 45%",
    ribbon: "from-sky-400/18 via-blue-400/14 to-cyan-300/12",
    glint: "text-sky-500/65 dark:text-sky-300/70",
    glintSymbols: ["☁", "✦"],
  },
  Evening: {
    icon: Sunset,
    label: "Evening Wind-Down",
    gradient:
      "from-rose-400/16 via-indigo-400/12 to-blue-600/10 dark:from-rose-500/18 dark:via-indigo-500/15 dark:to-blue-800/15",
    orb: "bg-rose-400/20 dark:bg-rose-500/15",
    iconBadge:
      "border border-rose-400/35 bg-gradient-to-br from-rose-500/25 to-pink-400/30 text-rose-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md backdrop-saturate-150 dark:border-rose-300/25 dark:from-rose-500/25 dark:to-pink-400/20 dark:text-rose-300",
    pill: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    nameGradient:
      "from-rose-600/95 via-pink-500/85 to-indigo-500/80 dark:from-rose-200/95 dark:via-pink-300/85 dark:to-indigo-300/75 dark:drop-shadow-[0_2px_12px_rgba(251,113,133,0.3)]",
    spotlight: "rgba(244, 63, 94, 0.12), rgba(129, 140, 248, 0.06) 45%",
    ribbon: "from-rose-400/16 via-pink-400/12 to-indigo-400/14",
    glint: "text-rose-500/65 dark:text-rose-300/70",
    glintSymbols: ["✧", "✦"],
  },
  Night: {
    icon: MoonStar,
    label: "Peaceful Night",
    gradient:
      "from-indigo-500/18 via-blue-600/12 to-slate-500/10 dark:from-indigo-500/22 dark:via-blue-600/15 dark:to-slate-900/20",
    orb: "bg-indigo-500/20 dark:bg-indigo-400/18",
    iconBadge:
      "border border-indigo-400/35 bg-gradient-to-br from-indigo-500/25 to-blue-500/30 text-indigo-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md backdrop-saturate-150 dark:border-indigo-300/25 dark:from-indigo-500/25 dark:to-blue-500/25 dark:text-indigo-300",
    pill: "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
    nameGradient:
      "from-indigo-600/95 via-violet-500/85 to-sky-500/80 dark:from-indigo-200/95 dark:via-violet-300/85 dark:to-sky-300/75 dark:drop-shadow-[0_2px_12px_rgba(129,140,248,0.3)]",
    spotlight: "rgba(99, 102, 241, 0.13), rgba(56, 189, 248, 0.06) 45%",
    ribbon: "from-indigo-500/18 via-violet-400/14 to-sky-400/12",
    glint: "text-indigo-500/65 dark:text-indigo-300/70",
    glintSymbols: ["☾", "✦"],
  },
};

const TWINKLE_GLINTS = [
  { left: "8%", top: "24%", delay: 0, duration: 3.4 },
  { left: "16%", top: "74%", delay: 1.4, duration: 4.0 },
  { left: "24%", top: "18%", delay: 0.6, duration: 3.7 },
  { left: "32%", top: "80%", delay: 2.2, duration: 4.4 },
  { left: "40%", top: "28%", delay: 0.9, duration: 3.5 },
  { left: "48%", top: "14%", delay: 1.1, duration: 4.1 },
  { left: "54%", top: "76%", delay: 2.5, duration: 3.9 },
  { left: "60%", top: "30%", delay: 0.3, duration: 3.6 },
  { left: "66%", top: "72%", delay: 0.5, duration: 3.8 },
  { left: "73%", top: "18%", delay: 1.9, duration: 4.2 },
  { left: "79%", top: "68%", delay: 1.2, duration: 3.5 },
  { left: "85%", top: "24%", delay: 1.8, duration: 3.6 },
  { left: "91%", top: "52%", delay: 0.8, duration: 4.0 },
  { left: "95%", top: "18%", delay: 2.7, duration: 3.7 },
];

export default function DashboardHeader({ user, greeting, time }) {
  const theme = PERIOD_THEMES[greeting] || PERIOD_THEMES.Morning;
  const PeriodIcon = theme.icon;
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const formattedTime = formatTime12h(time);
  const [timeDigits, timeMeridiem = ""] = formattedTime.split(" ");
  const formattedDateFull = formatOrdinalDate(time, { short: false });
  const dailyTip = getDailyHealthTip(time);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="group relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card-hover)] transition-colors duration-200 sm:px-6 sm:py-5"
    >
      {/* Dynamic time-of-day ambient gradient, cursor spotlight, and drifting light sweep. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.gradient}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, ${theme.spotlight}, transparent 72%)`,
        }}
      />
      <Motion.div
        aria-hidden="true"
        animate={{ x: ["-25%", "35%", "-25%"], rotate: [-10, 6, -10] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className={`pointer-events-none absolute -top-16 left-0 h-44 w-2/3 rounded-full bg-gradient-to-r blur-2xl ${theme.ribbon}`}
      />
      <Motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className={`pointer-events-none absolute -top-14 -right-10 h-48 w-48 rounded-full blur-3xl ${theme.orb}`}
      />
      {TWINKLE_GLINTS.map((glint, index) => (
        <Motion.span
          key={index}
          aria-hidden="true"
          animate={{ opacity: [0.15, 0.85, 0.15], scale: [0.85, 1.25, 0.85] }}
          transition={{
            duration: glint.duration,
            delay: glint.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`pointer-events-none absolute select-none text-sm leading-none sm:text-base ${theme.glint}`}
          style={{ left: glint.left, top: glint.top }}
        >
          {theme.glintSymbols[index % theme.glintSymbols.length]}
        </Motion.span>
      ))}
      <PeriodIcon
        aria-hidden="true"
        size={132}
        strokeWidth={1.25}
        className="pointer-events-none absolute -right-5 -bottom-7 text-[var(--color-heading)] opacity-[0.045] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-6 dark:opacity-[0.06]"
      />

      <div className="relative flex flex-col justify-between gap-4 lg:flex-row lg:items-center lg:gap-6">
        {/* Left: Period badge, full-wrap greeting, and compact rotating Today's Tip. */}
        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex items-start gap-3 sm:items-center">
            <Motion.div
              whileHover={{ rotate: 8, scale: 1.06 }}
              transition={{ duration: 0.2 }}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-md sm:h-11 sm:w-11 ${theme.iconBadge}`}
            >
              <PeriodIcon size={20} strokeWidth={2} />
            </Motion.div>

            <div className="min-w-0 flex-1">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-wide ${theme.pill}`}
              >
                <Sparkles size={10} />
                <span>{theme.label}</span>
              </span>

              <h1 className="mt-1 break-words text-xl font-bold leading-snug tracking-tight text-[var(--color-heading)] sm:text-2xl">
                Good {greeting}
                {user?.name && (
                  <>
                    ,{" "}
                    <span
                      className={`bg-gradient-to-r bg-clip-text text-2xl font-extrabold tracking-tight text-transparent drop-shadow-[0_1px_1px_rgba(255,255,255,0.45)] sm:text-3xl ${theme.nameGradient}`}
                    >
                      {user.name}
                    </span>
                  </>
                )}
              </h1>
            </div>
          </div>

          {/* Universal daily good-habit tip (rotates each calendar day). */}
          <div className="inline-flex max-w-xl items-center gap-2 rounded-xl border border-white/60 bg-white/45 px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_4px_14px_rgba(15,23,42,0.06)] backdrop-blur-md backdrop-saturate-150 transition-colors duration-150 dark:border-white/12 dark:bg-slate-900/45 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_14px_rgba(2,6,23,0.28)]">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/65 text-base text-[var(--color-heading)] dark:bg-white/10"
            >
              {dailyTip.symbol}
            </span>

            <p className="min-w-0 text-xs leading-snug text-[var(--color-secondary)] sm:text-[13px]">
              <span className="font-semibold text-[var(--color-heading)]">
                Today&apos;s Tip:{" "}
              </span>
              <span>{dailyTip.text}</span>
            </p>
          </div>
        </div>

        {/* Right: Prominent frosted-glass live clock & date display. */}
        <div className="self-start rounded-2xl border border-white/60 bg-white/45 px-5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_20px_rgba(15,23,42,0.07)] backdrop-blur-md backdrop-saturate-150 transition-colors duration-150 dark:border-white/12 dark:bg-slate-900/45 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_20px_rgba(2,6,23,0.3)] lg:self-auto lg:text-right">
          <div className="flex items-baseline gap-2 lg:justify-end">
            <span className="text-3xl font-bold tracking-tight tabular-nums text-[var(--color-heading)] sm:text-4xl">
              {timeDigits}
            </span>
            {timeMeridiem && (
              <span className="text-sm font-bold tracking-wider uppercase text-[var(--color-primary)] sm:text-base">
                {timeMeridiem}
              </span>
            )}
          </div>

          <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] sm:text-sm lg:justify-end">
            <Calendar
              size={14}
              className="shrink-0 text-[var(--color-primary)]"
            />
            <span className="whitespace-nowrap">{formattedDateFull}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
