// client/src/components/blood/blood-request/ManagementTokenModal.jsx

// Renders an animated, dark-mode-aware modal for entering a management token.
// Verifies the token before allowing guest blood request edit or delete actions.

import { AlertCircle, KeyRound, X } from "lucide-react";
import { useState } from "react";

import { AnimatedModal } from "../../motion/MotionPrimitives";

export default function ManagementTokenModal({
  open = false,
  request,
  action,
  submitting,
  error,
  onSubmit,
  onClose,
}) {
  const [token, setToken] = useState("");
  const [prevRequestId, setPrevRequestId] = useState(request?.id);

  // Reset token input whenever a different request modal opens.
  if (request?.id !== prevRequestId) {
    setPrevRequestId(request?.id);
    setToken("");
  }

  const actionLabel = action === "delete" ? "delete" : "edit";

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(token);
  };

  return (
    <AnimatedModal
      open={open && Boolean(request)}
      onBackdropClick={() => {
        if (!submitting) {
          onClose();
        }
      }}
      ariaLabelledBy="management-token-modal-title"
      panelClassName="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
            <KeyRound size={17} />
          </div>

          <div>
            <h2
              id="management-token-modal-title"
              className="text-base font-semibold text-[var(--color-heading)]"
            >
              Management Access
            </h2>

            <p className="mt-0.5 text-xs text-[var(--color-muted)]">
              Enter the management token to {actionLabel} this request.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          className="rounded-lg p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)] disabled:opacity-50"
          aria-label="Close management token modal"
        >
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4 p-5">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3.5 py-2.5 text-xs text-[var(--color-danger)]">
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="blood-request-management-token"
              className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
            >
              Management Token
            </label>

            <input
              id="blood-request-management-token"
              type="password"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              placeholder="Enter your management token"
              className="input"
              autoFocus
              autoComplete="off"
              disabled={submitting}
              required
            />

            <p className="mt-1.5 text-xs text-[var(--color-muted)]">
              Use the management token shown when this request was created.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2.5 border-t border-[var(--color-border)] px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)] disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting || !token.trim()}
            className="rounded-xl border border-white/25 bg-gradient-to-r from-[#F43F5E]/85 to-[#E11D48]/85 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(244,63,94,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#E11D48]/95 hover:to-[#BE123C]/95 hover:shadow-[0_10px_24px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "Verifying..." : "Verify Token"}
          </button>
        </div>
      </form>
    </AnimatedModal>
  );
}
