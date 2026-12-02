// client/src/pages/Home.jsx

// Provides the public MediSync landing page for desktop and mobile.
// Combines hero, feature grid, workflow steps, health trends, privacy, and CTA sections.

import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardPlus,
  ShieldCheck,
  TrendingUp,
  UserPlus,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import {
  FadeInSection,
  StaggerItem,
  StaggerList,
} from "../components/motion/MotionPrimitives";

import HomeHero from "../components/home/HomeHero";
import HomeFeatures from "../components/home/HomeFeatures";
import HomeHealthSection from "../components/home/HomeHealthSection";

const workflowSteps = [
  {
    number: "01",
    title: "Create Account",
    text: "Register with email or Google and set up your personal health profile.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Add Health Data",
    text: "Log medicines, doctors, prescriptions, lab reports, and daily vitals.",
    icon: ClipboardPlus,
  },
  {
    number: "03",
    title: "Track & Export",
    text: "Review AI insights, track trends, and export PDFs or Emergency Cards.",
    icon: TrendingUp,
  },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero section */}
      <HomeHero user={user} />

      {/* Feature overview */}
      <HomeFeatures />

      {/* How MediSync works */}
      <FadeInSection className="border-y border-slate-200/80 bg-slate-100/60 py-16 dark:border-slate-800 dark:bg-slate-900/50 lg:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              Simple Onboarding
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
              How MediSync works
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Start organizing your health information in three quick steps.
            </p>
          </div>

          <StaggerList className="mt-10 grid gap-6 md:grid-cols-3">
            {workflowSteps.map((step) => {
              const Icon = step.icon;

              return (
                <StaggerItem key={step.title}>
                  <div className="card h-full p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                        <Icon size={21} />
                      </div>

                      <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.text}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerList>
        </div>
      </FadeInSection>

      {/* Health monitoring overview */}
      <HomeHealthSection />

      {/* Privacy & security highlight */}
      <FadeInSection
        className="border-y border-sky-100 py-16 dark:border-slate-800"
        style={{ backgroundColor: "var(--color-ice)" }}
      >
        <div className="container text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-sky-400">
              <ShieldCheck size={30} />
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Your health data, organized securely
            </h2>

            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Every record is scoped strictly to your account with encrypted
              private fields and secure httpOnly session cookies.
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* Public visitor call to action */}
      {!user && (
        <FadeInSection className="container py-16 lg:py-20">
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-12 text-center text-white shadow-xl shadow-blue-900/15 sm:px-12 sm:py-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start managing your health today
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-blue-100">
              Create your MediSync account or try the public Lifestyle Score
              calculator right away.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/signup"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-blue-700 shadow-sm transition-colors duration-150 hover:bg-sky-50"
              >
                <span>Create Account</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/lifestyle"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/20"
              >
                Try Lifestyle Score
              </Link>
            </div>
          </div>
        </FadeInSection>
      )}
    </div>
  );
}
