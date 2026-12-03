// client/src/components/dashboard/DashboardRecords.jsx

// Renders interactive read-only Prescriptions and Reports cards on the Dashboard.
// Matches the Active Medicines and My Doctors card layout with click-to-open detail modals.
// Displays each document's title and upload date in a two-column row on mobile and desktop.

import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  FileBarChart,
  FileImage,
} from "lucide-react";
import { Link } from "react-router-dom";

import MedicalRecordModal from "../medical-record/MedicalRecordModal";

const RECORD_CONFIGS = {
  prescription: { singular: "prescription" },
  report: { singular: "report" },
};

function formatRecordDate(value) {
  if (!value) {
    return "No date";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "No date";
  }

  return parsed.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function DashboardRecords({
  prescriptions = [],
  reports = [],
}) {
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [selectedType, setSelectedType] = useState("prescription");

  const openRecord = (record, type) => {
    setSelectedType(type);
    setSelectedRecord(record);
  };

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="section-title">Health Records Summary</h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <RecordListCard
          title="Prescriptions"
          subtitle="Uploaded prescription documents"
          items={prescriptions}
          emptyText="No prescriptions uploaded yet."
          manageLabel="Manage Prescriptions"
          to="/prescriptions"
          icon={FileImage}
          onSelect={(item) => openRecord(item, "prescription")}
        />

        <RecordListCard
          title="Reports"
          subtitle="Uploaded lab & diagnostic reports"
          items={reports}
          emptyText="No reports uploaded yet."
          manageLabel="Manage Reports"
          to="/reports"
          icon={FileBarChart}
          onSelect={(item) => openRecord(item, "report")}
        />
      </div>

      {/* Read-only frosted detail modal opened directly from the Dashboard. */}
      <MedicalRecordModal
        record={selectedRecord}
        config={RECORD_CONFIGS[selectedType]}
        onClose={() => setSelectedRecord(null)}
      />
    </>
  );
}

// Renders a read-only interactive list card for prescriptions or reports.
function RecordListCard({
  title,
  subtitle,
  items,
  emptyText,
  manageLabel,
  to,
  icon: Icon,
  onSelect,
}) {
  return (
    <section className="card flex flex-col justify-between overflow-hidden !p-0">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] px-4 py-4 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Icon size={20} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-base font-semibold text-[var(--color-heading)]">
                  {title}
                </h3>
                <span className="shrink-0 rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-xs font-semibold tabular-nums text-[var(--color-muted)]">
                  {items.length}
                </span>
              </div>
              <p className="truncate text-xs text-[var(--color-muted)]">
                {subtitle}
              </p>
            </div>
          </div>

          <Link
            to={to}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[var(--color-primary)] transition hover:border-[var(--color-border-accent)] hover:bg-[var(--color-primary-soft)] sm:px-3"
          >
            <span>{manageLabel}</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-[var(--color-muted)]">
            {emptyText}
          </div>
        ) : (
          <ul className="divide-y divide-[var(--color-border)]">
            {items.map((item) => (
              <li key={item._id}>
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-[var(--color-surface-muted)]/80 sm:px-5"
                >
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]">
                    {item.title || `Untitled ${title.slice(0, -1)}`}
                  </p>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2 py-1 text-[11px] font-medium whitespace-nowrap text-[var(--color-muted)]">
                      <CalendarDays
                        size={11}
                        className="text-[var(--color-primary)]"
                      />
                      <span>Uploaded on: {formatRecordDate(item.createdAt)}</span>
                    </span>

                    <ChevronRight
                      size={15}
                      className="shrink-0 text-[var(--color-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-primary)]"
                    />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
