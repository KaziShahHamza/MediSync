// client/src/components/dashboard/DashboardQuickActions.jsx

// Renders compact horizontal navigation tiles for the main MediSync dashboard features.
// Uses a balanced 6-card grid with semantic Light/Dark tokens and gentle hover lift.

import {
  Activity,
  ArrowRight,
  Bot,
  FileImage,
  Pill,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  InteractiveCard,
  StaggerItem,
  StaggerList,
} from "../motion/MotionPrimitives";

// Define the available dashboard navigation shortcuts.
const actions = [
  {
    title: "Medicines",
    description: "Manage dosage schedules",
    path: "/medicines",
    icon: Pill,
  },
  {
    title: "Health Charts",
    description: "Review vitals & trends",
    path: "/health",
    icon: Activity,
  },
  {
    title: "AI Assistant",
    description: "Ask health questions",
    path: "/chatbot",
    icon: Bot,
  },
  {
    title: "Doctors",
    description: "Healthcare providers",
    path: "/doctors",
    icon: Stethoscope,
  },
  {
    title: "Prescriptions",
    description: "Uploaded medical records",
    path: "/prescriptions",
    icon: FileImage,
  },
  {
    title: "Profile",
    description: "Personal & emergency info",
    path: "/profile",
    icon: UserRound,
  },
];

// Render the dashboard shortcut grid from the shared configuration.
export default function DashboardQuickActions() {
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="section-title">Quick Actions</h2>
      </div>

      <StaggerList className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => (
          <StaggerItem key={action.path}>
            <QuickActionCard {...action} />
          </StaggerItem>
        ))}
      </StaggerList>
    </>
  );
}

// Render an individual compact horizontal shortcut tile.
function QuickActionCard({ title, description, path, icon: Icon }) {
  // Keep each shortcut card fully clickable through the route link.
  return (
    <Link to={path} className="block h-full">
      <InteractiveCard className="glass-surface group flex h-full items-center gap-4 rounded-2xl border !p-4 transition hover:border-[var(--color-border-accent)]">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[var(--color-primary)] ring-1 ring-sky-200/70 transition-transform duration-150 group-hover:scale-105 dark:ring-sky-500/25"
          style={{ backgroundImage: "var(--gradient-brand-soft)" }}
        >
          <Icon size={21} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-[var(--color-heading)] transition group-hover:text-[var(--color-primary)] sm:text-base">
            {title}
          </h3>

          <p className="mt-0.5 text-xs text-[var(--color-muted)] sm:text-sm">
            {description}
          </p>
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-muted)] transition group-hover:bg-[var(--color-primary-soft)] group-hover:text-[var(--color-primary)]">
          <ArrowRight
            size={15}
            className="transition group-hover:translate-x-0.5"
          />
        </div>
      </InteractiveCard>
    </Link>
  );
}
