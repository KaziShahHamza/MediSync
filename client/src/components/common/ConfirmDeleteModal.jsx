// client/src/components/common/ConfirmDeleteModal.jsx

// Renders a reusable, animated delete confirmation dialog.
// Uses Warm Coral danger accents and supports Light/Dark themes and Escape key.

import { useEffect } from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";

import { AnimatedModal } from "../motion/MotionPrimitives";

export default function ConfirmDeleteModal({
  open,
  title = "Confirm Delete",
  message = "Are you sure you want to delete this item? This action cannot be undone.",
  confirmLabel = "Delete",
  loading = false,
  onConfirm,
  onCancel,
}) {
  // Closes the dialog when pressing Escape while not busy.
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape" && !loading) {
        onCancel();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, loading, onCancel]);

  return (
    <AnimatedModal
      open={open}
      onBackdropClick={() => {
        if (!loading) {
          onCancel();
        }
      }}
      ariaLabelledBy="confirm-delete-title"
      panelClassName="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
              <AlertTriangle size={22} />
            </div>

            <div>
              <h2
                id="confirm-delete-title"
                className="text-base font-semibold text-[var(--color-heading)]"
              >
                {title}
              </h2>

              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                {message}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="shrink-0 rounded-lg p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)] disabled:opacity-50"
            aria-label="Close confirmation dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)] disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-danger)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--color-danger-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={16} />
            {loading ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </AnimatedModal>
  );
}
