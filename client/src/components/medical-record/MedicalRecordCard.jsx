// client/src/components/medical-record/MedicalRecordCard.jsx

// Displays an individual medical record card with image preview and metadata.
// Supports Light/Dark mode, hover motion, and click-to-view + delete actions.

import { CalendarDays, Expand, Trash2 } from "lucide-react";

import { InteractiveCard } from "../motion/MotionPrimitives";

export default function MedicalRecordCard({ record, onOpen, onDelete }) {
  const handleOpen = () => {
    onOpen(record);
  };

  const handleDelete = (event) => {
    event.stopPropagation();
    onDelete(record._id);
  };

  return (
    <InteractiveCard className="h-full">
      <article
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleOpen();
          }
        }}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-card-hover)]"
      >
        <div className="relative h-48 overflow-hidden bg-[var(--color-surface-muted)]">
          <img
            src={record.imageUrl}
            alt={record.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition duration-200 group-hover:bg-slate-950/25">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-surface)]/90 px-3 py-1.5 text-xs font-semibold text-[var(--color-heading)] opacity-0 shadow-md backdrop-blur-xs transition duration-200 group-hover:opacity-100">
              <Expand size={14} className="text-[var(--color-primary)]" />
              View details
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="truncate text-base font-semibold text-[var(--color-heading)]">
            {record.title}
          </h3>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
            <CalendarDays size={13} />
            <span>
              Uploaded {new Date(record.createdAt).toLocaleDateString()}
            </span>
          </div>

          <div className="mt-auto pt-4">
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)]/50 py-2 text-xs font-semibold text-[var(--color-danger)] transition hover:bg-[var(--color-danger-soft)]"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>
      </article>
    </InteractiveCard>
  );
}
