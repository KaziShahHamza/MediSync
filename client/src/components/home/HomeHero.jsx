// client/src/components/home/HomeHero.jsx

// Renders the primary Ice Blue hero section for MediSync.
// Displays auth-aware CTAs, urgent blood access, and a diagnostic preview panel.

import { Link } from "react-router-dom";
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

export default function HomeHero({ user }) {
  return (
    <section
      className="relative overflow-hidden border-b border-sky-100 py-14 dark:border-slate-800 sm:py-20 lg:py-24"
      style={{ backgroundColor: "var(--color-ice)" }}
    >
      {/* Subtle ambient Royal Blue / Sky Blue radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl dark:bg-blue-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl dark:bg-sky-500/10"
      />

      <div className="container relative">
        <PageTransition className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left hero copy and primary actions */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-blue-600 shadow-xs dark:border-sky-800/60 dark:bg-slate-900/80 dark:text-sky-400">
              <HeartPulse size={15} />
              <span>Personal Healthcare & AI Companion</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-6xl">
              Manage your health{" "}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-400 dark:to-cyan-300">
                with confidence
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Organize medicines, track vitals, store prescriptions and lab
              reports, and get bilingual AI insights—all in one secure workspace.
            </p>

            {/* Primary auth-aware calls to action */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {!user ? (
                <>
                  <Link to="/signup" className="btn-primary">
                    <span>Create Free Account</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link to="/login" className="btn-secondary">
                    Login / Demo
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/dashboard" className="btn-primary">
                    <span>Go to Dashboard</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link to="/assistant" className="btn-secondary">
                    <Sparkles size={16} className="text-blue-600 dark:text-sky-400" />
                    <span>Open AI Assistant</span>
                  </Link>
                </>
              )}

              <Link
                to="/blood-search"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 text-sm font-medium text-rose-600 transition-colors duration-150 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
              >
                <Droplets size={16} />
                <span>Need Blood?</span>
              </Link>
            </div>

            {/* Compact trust strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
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
            <InteractiveCard className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-white/95 p-5 shadow-xl shadow-sky-900/8 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/90 sm:p-6">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1"
                style={{ backgroundImage: "var(--gradient-brand)" }}
              />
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
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                  Live
                </span>
              </div>

              {/* Metric preview grid */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-700 dark:bg-slate-900/60">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Blood Pressure
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                    118/76
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    Normal · mmHg
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-700 dark:bg-slate-900/60">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Blood Sugar
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                    5.4
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-sky-600 dark:text-sky-400">
                    Optimal · mmol/L
                  </p>
                </div>
              </div>

              {/* Lifestyle progress bar */}
              <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/60 p-3.5 dark:border-sky-900/50 dark:bg-sky-950/30">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-200">
                    Lifestyle Wellness Score
                  </span>
                  <span className="text-blue-600 dark:text-sky-400">84 / 100</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sky-100 dark:bg-slate-700">
                  <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-blue-600 to-sky-400" />
                </div>
              </div>

              {/* Medicine & urgent triage footer */}
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5 text-xs dark:border-slate-700">
                  <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                    <Pill size={15} className="text-blue-600 dark:text-blue-400" />
                    Evening Medicine Schedule
                  </span>
                  <span className="font-semibold text-blue-600 dark:text-sky-400">
                    On Track
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-rose-200/70 bg-rose-50/70 px-3.5 py-2.5 text-xs dark:border-rose-500/30 dark:bg-rose-500/10">
                  <span className="inline-flex items-center gap-2 font-medium text-rose-700 dark:text-rose-300">
                    <Droplets size={15} className="text-rose-500 dark:text-rose-400" />
                    Emergency Card & Blood Network
                  </span>
                  <span className="font-semibold text-rose-600 dark:text-rose-400">
                    Ready
                  </span>
                </div>
              </div>
            </InteractiveCard>
          </div>
        </PageTransition>
      </div>
    </section>
  );
}
