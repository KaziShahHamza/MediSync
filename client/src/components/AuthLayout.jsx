// client/src/components/AuthLayout.jsx

// Provides a responsive two-column layout for Login, Signup, and Forgot Password.
// Pairs an Ice Blue product panel with a Light/Dark form card and subtle motion.

import { CheckCircle2, HeartPulse, ShieldCheck } from "lucide-react";

import { PageTransition } from "./motion/MotionPrimitives";

const FEATURES = [
  "Medicine schedules & dosage tracking",
  "BMI, blood pressure & blood sugar trends",
  "Encrypted prescriptions, reports & AI OCR",
  "Doctor directory & urgent blood network",
];

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10 sm:py-14">
      <PageTransition className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-700/80 dark:bg-slate-800/95 lg:grid-cols-12">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-1"
          style={{ backgroundImage: "var(--gradient-brand)" }}
        />

        {/* Product introduction panel */}
        <div
          className="relative hidden flex-col justify-between overflow-hidden border-r border-sky-100 p-10 dark:border-slate-700/80 lg:col-span-5 lg:flex"
          style={{ backgroundColor: "var(--color-ice)" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-300/25 blur-3xl dark:bg-blue-500/15"
          />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3 py-1 text-xs font-semibold text-blue-600 dark:border-sky-800/60 dark:bg-slate-900/70 dark:text-sky-400">
              <HeartPulse size={14} />
              <span>MediSync Platform</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
              Manage your health{" "}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-400 dark:to-cyan-300">
                smarter
              </span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Keep medicines, vitals, doctors, and medical documents organized
              in one private, accessible health workspace.
            </p>

            <div className="mt-8 space-y-3.5">
              {FEATURES.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-blue-600 dark:text-sky-400"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="relative mt-10 flex items-center gap-2 rounded-2xl border border-sky-200/80 bg-white/85 px-3.5 py-2.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300"
            style={{ backgroundImage: "var(--gradient-brand-soft)" }}
          >
            <ShieldCheck
              size={16}
              className="shrink-0 text-blue-600 dark:text-sky-400"
            />
            <span>Private account-scoped records with AES-256 encryption</span>
          </div>
        </div>

        {/* Authentication form panel */}
        <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              {title}
            </h2>

            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          </div>

          {children}
        </div>
      </PageTransition>
    </div>
  );
}
