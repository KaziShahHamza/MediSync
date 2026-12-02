// client/src/components/dashboard/DashboardRecords.jsx

// Displays summary counts for medicines, doctors, and prescription records.
// Uses centered visual hierarchy with a full-width action footer for balanced cards.

import { ArrowRight, FileImage, Pill, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

import {
  InteractiveCard,
  StaggerItem,
  StaggerList,
} from "../motion/MotionPrimitives";

export default function DashboardRecords({ summary }) {
  // Render the dashboard record summary section.
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="section-title">Health Records Summary</h2>
      </div>

      <StaggerList className="grid gap-5 md:grid-cols-3">
        <StaggerItem>
          <RecordCard
            title="Medicines"
            count={summary.medicines}
            linkText="Manage Medicines"
            to="/medicines"
            icon={Pill}
          />
        </StaggerItem>

        <StaggerItem>
          <RecordCard
            title="Doctors"
            count={summary.doctors}
            linkText="View Doctors"
            to="/doctors"
            icon={Stethoscope}
          />
        </StaggerItem>

        <StaggerItem>
          <RecordCard
            title="Prescriptions"
            count={summary.prescriptions}
            linkText="View Prescriptions"
            to="/prescriptions"
            icon={FileImage}
          />
        </StaggerItem>
      </StaggerList>
    </>
  );
}

// Render a horizontal record summary card with icon, label, count, and action footer.
function RecordCard({ title, count, linkText, to, icon: Icon }) {
  return (
    <Link to={to} className="block h-full">
      <InteractiveCard className="card group flex h-full flex-col justify-between overflow-hidden !p-0 transition hover:border-[var(--color-border-accent)]">
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Icon size={21} />
            </div>

            <div>
              <p className="text-base font-semibold text-[var(--color-heading)]">
                {title}
              </p>
              <p className="text-xs text-[var(--color-muted)]">Saved records</p>
            </div>
          </div>

          <p className="text-3xl font-bold tracking-tight tabular-nums text-[var(--color-heading)]">
            {count}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-surface-muted)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition group-hover:bg-[var(--color-primary-soft)]">
          <span>{linkText}</span>
          <ArrowRight
            size={15}
            className="transition group-hover:translate-x-0.5"
          />
        </div>
      </InteractiveCard>
    </Link>
  );
}
