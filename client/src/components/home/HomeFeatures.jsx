// client/src/components/home/HomeFeatures.jsx

// Renders the homepage feature overview grid with subtle staggered motion.
// Highlights MediSync capabilities across medicines, vitals, records, AI, and blood care.

import {
  Brain,
  Droplets,
  FileText,
  HeartPulse,
  Pill,
  Stethoscope,
} from "lucide-react";

import {
  FadeInSection,
  InteractiveCard,
  StaggerItem,
  StaggerList,
} from "../motion/MotionPrimitives";

const features = [
  {
    title: "Medicine Management",
    text: "Track dosage schedules, durations, and medicine photos so you never miss a dose.",
    icon: Pill,
    accent: "primary",
  },
  {
    title: "Health Tracking",
    text: "Monitor BMI, blood pressure, and blood sugar over time with clear visual trends.",
    icon: HeartPulse,
    accent: "sky",
  },
  {
    title: "Prescriptions & Lab OCR",
    text: "Upload prescriptions and lab reports with AI-assisted summaries in English or বাংলা.",
    icon: FileText,
    accent: "primary",
  },
  {
    title: "Doctor Directory",
    text: "Keep specialists, hospitals, chambers, and consultation contacts neatly organized.",
    icon: Stethoscope,
    accent: "sky",
  },
  {
    title: "AI Health Assistant",
    text: "Ask context-aware questions about your records, medicines, and lifestyle score.",
    icon: Brain,
    accent: "primary",
  },
  {
    title: "Urgent Blood Network",
    text: "Search verified donors by blood group and district or post urgent blood requests.",
    icon: Droplets,
    accent: "urgent",
  },
];

const ACCENT_STYLES = {
  primary:
    "bg-gradient-to-br from-blue-50 to-sky-100/80 text-blue-600 ring-1 ring-blue-200/60 dark:from-blue-500/20 dark:to-sky-500/15 dark:text-blue-400 dark:ring-blue-500/25",
  sky: "bg-gradient-to-br from-sky-50 to-cyan-100/80 text-sky-600 ring-1 ring-sky-200/60 dark:from-sky-500/20 dark:to-cyan-500/15 dark:text-sky-400 dark:ring-sky-500/25",
  urgent:
    "bg-gradient-to-br from-rose-50 to-rose-100/80 text-rose-500 ring-1 ring-rose-200/60 dark:from-rose-500/20 dark:to-rose-500/10 dark:text-rose-400 dark:ring-rose-500/25",
};

const CARD_HOVER_STYLES = {
  primary: "hover:border-sky-300/80 dark:hover:border-sky-500/40",
  sky: "hover:border-sky-300/80 dark:hover:border-sky-500/40",
  urgent: "hover:border-rose-300/80 dark:hover:border-rose-500/40",
};

export default function HomeFeatures() {
  return (
    <FadeInSection className="container py-16 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
          Platform Capabilities
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Everything you need for better health management
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Focused tools built around everyday care, medical records, and rapid
          emergency readiness.
        </p>
      </div>

      <StaggerList className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <StaggerItem key={feature.title}>
              <InteractiveCard
                className={`glass-surface h-full rounded-2xl border p-6 transition-all duration-150 ${CARD_HOVER_STYLES[feature.accent]}`}
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${ACCENT_STYLES[feature.accent]}`}
                >
                  <Icon size={21} strokeWidth={2} />
                </div>

                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.text}
                </p>
              </InteractiveCard>
            </StaggerItem>
          );
        })}
      </StaggerList>
    </FadeInSection>
  );
}
