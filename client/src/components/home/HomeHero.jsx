// client/src/components/home/HomeHero.jsx

// Renders the primary Ice Blue hero section for MediSync.
// Displays auth-aware CTAs, urgent blood access, and a diagnostic preview panel.

import { useState } from "react";
import { Link } from "react-router-dom";
import { m as Motion } from "motion/react";
import {
  Activity,
  ArrowRight,
  Droplets,
  HeartPulse,
  Pill,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  InteractiveCard,
  PageTransition,
} from "../motion/MotionPrimitives";
import { EASE_STANDARD, MOTION_DURATION } from "../motion/motionTokens";

const LIGHT_MOTES = [
  { left: "6%", top: "82%", size: 7, delay: 0.2, duration: 7.2 },
  { left: "12%", top: "78%", size: 9, delay: 0, duration: 6.5 },
  { left: "19%", top: "90%", size: 6, delay: 2.4, duration: 7.8 },
  { left: "26%", top: "86%", size: 8, delay: 1.2, duration: 7.5 },
  { left: "33%", top: "80%", size: 10, delay: 3.1, duration: 8.4 },
  { left: "41%", top: "92%", size: 6, delay: 0.8, duration: 6.9 },
  { left: "48%", top: "82%", size: 11, delay: 0.6, duration: 8 },
  { left: "55%", top: "88%", size: 7, delay: 2.6, duration: 7.3 },
  { left: "62%", top: "79%", size: 9, delay: 1.7, duration: 7.9 },
  { left: "68%", top: "91%", size: 7, delay: 2.1, duration: 7 },
  { left: "75%", top: "84%", size: 10, delay: 0.4, duration: 8.5 },
  { left: "82%", top: "76%", size: 9, delay: 1.5, duration: 6.8 },
  { left: "87%", top: "89%", size: 6, delay: 3.4, duration: 7.6 },
  { left: "92%", top: "84%", size: 8, delay: 2.8, duration: 8.2 },
  { left: "96%", top: "78%", size: 6, delay: 1.1, duration: 7.1 },
];

export default function HomeHero({ user }) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });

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
      className="relative -mt-16 flex min-h-screen items-center overflow-hidden border-b border-sky-100 pb-10 pt-22 dark:border-slate-800 sm:pb-16 sm:pt-28 lg:py-24"
      style={{ backgroundColor: "var(--color-ice)" }}
    >
      {/* Interactive cursor-following aurora spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(37, 99, 235, 0.14), rgba(56, 189, 248, 0.09) 45%, transparent 72%)`,
        }}
      />

      {/* Soft drifting aurora gradient ribbons */}
      <Motion.div
        aria-hidden="true"
        animate={{
          x: ["-12%", "12%", "-12%"],
          y: ["-8%", "10%", "-8%"],
          rotate: [-8, 6, -8],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-[-10%] h-80 w-[75%] rounded-full bg-gradient-to-r from-blue-500/20 via-cyan-400/22 to-indigo-400/18 blur-2xl dark:from-blue-600/22 dark:via-sky-500/20 dark:to-indigo-500/18"
      />
      <Motion.div
        aria-hidden="true"
        animate={{
          x: ["12%", "-14%", "12%"],
          y: ["8%", "-12%", "8%"],
          rotate: [8, -6, 8],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 right-[-10%] h-80 w-[70%] rounded-full bg-gradient-to-r from-sky-400/22 via-indigo-400/16 to-rose-400/16 blur-2xl dark:from-cyan-500/18 dark:via-indigo-500/16 dark:to-rose-500/14"
      />

      {/* Soft rising light motes */}
      {LIGHT_MOTES.map((mote, index) => (
        <Motion.span
          key={index}
          aria-hidden="true"
          animate={{
            y: [0, -140, -240],
            opacity: [0, 0.65, 0],
            scale: [0.8, 1.15, 0.7],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`pointer-events-none absolute z-20 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.65)] dark:from-sky-400 dark:to-cyan-200 ${
            index % 2 === 1 ? "hidden sm:block" : ""
          }`}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
          }}
        />
      ))}

      <div className="container relative z-10">
        <PageTransition className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left hero copy and primary actions */}
          <div className="lg:col-span-7">
            <div className="glass-surface inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-blue-600 dark:text-sky-400 sm:px-3.5 sm:py-1.5">
              <HeartPulse size={15} />
              <span>Personal Healthcare & AI Companion</span>
            </div>

            <h1 className="mt-3.5 text-3xl font-bold leading-[1.12] tracking-tight text-slate-900 dark:text-slate-50 sm:mt-5 sm:text-5xl lg:text-6xl">
              Manage your health{" "}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-400 dark:to-cyan-300">
                with confidence
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-lg">
              Organize medicines, track vitals, store prescriptions and lab
              reports, and get bilingual AI insights—all in one secure workspace.
            </p>

            {/* Primary auth-aware calls to action */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              {!user ? (
                <>
                  <Link
                    to="/signup"
                    className="btn-primary backdrop-blur-md backdrop-saturate-150"
                  >
                    <span>Create Free Account</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link to="/login" className="glass-btn">
                    Login / Demo
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    className="btn-primary backdrop-blur-md backdrop-saturate-150"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link to="/assistant" className="glass-btn">
                    <Sparkles size={16} className="text-blue-600 dark:text-sky-400" />
                    <span>Open AI Assistant</span>
                  </Link>
                </>
              )}

              <Link
                to="/blood-search"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-rose-300/70 bg-rose-500/12 px-4 text-sm font-semibold text-rose-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md backdrop-saturate-150 transition-all duration-150 hover:-translate-y-0.5 hover:bg-rose-500/20 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
              >
                <Droplets size={16} />
                <span>Need Blood?</span>
              </Link>
            </div>

            {/* Compact trust strip */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:mt-8 sm:gap-x-6">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-blue-600 dark:text-sky-400" />
                AES-256 Encrypted Records
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={15} className="text-sky-500" />
                English & বাংলা AI Summaries
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Activity size={15} className="text-blue-600 dark:text-sky-400" />
                Instant PDF Health Exports
              </span>
            </div>
          </div>

          {/* Right diagnostic preview panel */}
          <div className="lg:col-span-5">
            <InteractiveCard className="glass-surface rounded-3xl border p-4 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-700">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                    <HeartPulse size={19} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      Diagnostic Snapshot
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Synced & encrypted
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-600 dark:bg-sky-500/15 dark:text-sky-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
                  </span>
                  Live
                </span>
              </div>

              {/* Metric preview grid */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Motion.div
                  whileHover={{ y: -2, scale: 1.01 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: EASE_STANDARD }}
                  className="cursor-default rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 transition-colors hover:border-sky-300/80 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-sky-500/40"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Blood Pressure
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                    118/76
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    Normal · mmHg
                  </p>
                </Motion.div>

                <Motion.div
                  whileHover={{ y: -2, scale: 1.01 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: EASE_STANDARD }}
                  className="cursor-default rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 transition-colors hover:border-sky-300/80 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-sky-500/40"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Blood Sugar
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                    5.4
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-sky-600 dark:text-sky-400">
                    Optimal · mmol/L
                  </p>
                </Motion.div>
              </div>

              {/* Lifestyle progress bar */}
              <Motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: MOTION_DURATION.fast, ease: EASE_STANDARD }}
                className="mt-4 cursor-default rounded-2xl border border-sky-100 bg-sky-50/60 p-3.5 transition-colors hover:border-sky-300/80 dark:border-sky-900/50 dark:bg-sky-950/30 dark:hover:border-sky-500/40"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-200">
                    Lifestyle Wellness Score
                  </span>
                  <span className="text-blue-600 dark:text-sky-400">84 / 100</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sky-100 dark:bg-slate-700">
                  <Motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "84%" }}
                    transition={{ duration: 0.75, delay: 0.2, ease: EASE_STANDARD }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                  />
                </div>
              </Motion.div>

              {/* Medicine & urgent triage footer */}
              <div className="mt-4 space-y-2.5">
                <Motion.div
                  whileHover={{ x: 3 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: EASE_STANDARD }}
                  className="flex cursor-default items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5 text-xs transition-colors hover:border-sky-300/80 dark:border-slate-700 dark:hover:border-sky-500/40"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                    <Pill size={15} className="text-blue-600 dark:text-blue-400" />
                    Evening Medicine Schedule
                  </span>
                  <span className="font-semibold text-blue-600 dark:text-sky-400">
                    On Track
                  </span>
                </Motion.div>

                <Motion.div
                  whileHover={{ x: 3 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: EASE_STANDARD }}
                  className="flex cursor-default items-center justify-between rounded-xl border border-rose-200/70 bg-rose-50/70 px-3.5 py-2.5 text-xs transition-colors hover:border-rose-300 dark:border-rose-500/30 dark:bg-rose-500/10 dark:hover:border-rose-400/50"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-rose-700 dark:text-rose-300">
                    <Droplets size={15} className="text-rose-500 dark:text-rose-400" />
                    Emergency Card & Blood Network
                  </span>
                  <span className="font-semibold text-rose-600 dark:text-rose-400">
                    Ready
                  </span>
                </Motion.div>
              </div>
            </InteractiveCard>
          </div>
        </PageTransition>
      </div>
    </section>
  );
}
