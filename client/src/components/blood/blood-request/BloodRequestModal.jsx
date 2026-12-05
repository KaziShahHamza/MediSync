// client/src/components/blood/blood-request/BloodRequestModal.jsx

// Renders the animated, dark-mode-aware modal to create or edit blood requests.
// Displays request status messages and embeds the blood request form.

import { AlertCircle, CheckCircle2, Droplets, X } from "lucide-react";

import { AnimatedModal } from "../../motion/MotionPrimitives";
import ManagementTokenNotice from "./ManagementTokenNotice";
import BloodRequestForm from "./BloodRequestForm";

export default function BloodRequestModal({
  open = false,
  user,
  editingRequest,
  requestForm,
  requestUpazilas,
  hospitalSelectValue,
  requestError,
  requestSuccess,
  requestSubmitting,
  copied,
  onRequestChange,
  onHospitalChange,
  onSubmit,
  onCopyToken,
  onClose,
}) {
  const modalTitle = editingRequest
    ? "Edit Blood Request"
    : "Post Blood Request";

  const submitLabel = requestSubmitting
    ? editingRequest
      ? "Updating..."
      : "Posting..."
    : editingRequest
      ? "Update Request"
      : "Post Blood Request";

  const hasManagementToken = Boolean(requestSuccess?.managementToken);

  return (
    <AnimatedModal
      open={open}
      onBackdropClick={() => {
        if (!requestSubmitting) {
          onClose();
        }
      }}
      ariaLabelledBy="blood-request-modal-title"
      panelClassName={`glass-modal-panel flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border shadow-2xl ${
        hasManagementToken ? "max-w-xl" : "max-w-3xl"
      }`}
    >
      {/* Sticky header with Warm Coral icon badge and close button. */}
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--color-border)] bg-transparent px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F43F5E] to-[#FB7185] text-white shadow-xs">
            <Droplets size={18} />
          </div>

          <div>
            <h2
              id="blood-request-modal-title"
              className="text-lg font-semibold text-[var(--color-heading)]"
            >
              {hasManagementToken ? "Save Your Private Token" : modalTitle}
            </h2>

            <p className="mt-0.5 text-xs text-[var(--color-muted)] sm:text-sm">
              {hasManagementToken
                ? "Keep this private token safe so you can update or remove your request anytime."
                : "Provide accurate location and contact details so donors can reach you fast."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={requestSubmitting}
          className="shrink-0 rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)] disabled:opacity-50"
          aria-label="Close blood request modal"
        >
          <X size={20} />
        </button>
      </div>

      {hasManagementToken ? (
        <div className="space-y-5 p-5 sm:p-6">
          <ManagementTokenNotice
            managementToken={requestSuccess.managementToken}
            copied={copied}
            onCopy={onCopyToken}
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {requestSuccess && (
              <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[var(--color-success)]/30 bg-[var(--color-success-soft)] px-4 py-3 text-sm text-[var(--color-success)]">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <p className="font-medium">{requestSuccess.message}</p>
              </div>
            )}

            <BloodRequestForm
              user={user}
              requestForm={requestForm}
              requestUpazilas={requestUpazilas}
              hospitalSelectValue={hospitalSelectValue}
              onRequestChange={onRequestChange}
              onHospitalChange={onHospitalChange}
            />
          </div>

          {/* Sticky footer with inline error feedback and Warm Coral submit CTA. */}
          <div className="flex shrink-0 flex-col gap-3 border-t border-[var(--color-border)] bg-transparent px-5 py-4 sm:px-6">
            {requestError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3.5 py-2.5 text-sm text-[var(--color-danger)]"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{requestError}</span>
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                disabled={requestSubmitting}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={requestSubmitting}
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-gradient-to-r from-[#F43F5E]/85 to-[#E11D48]/85 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(244,63,94,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#E11D48]/95 hover:to-[#BE123C]/95 hover:shadow-[0_10px_24px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitLabel}
              </button>
            </div>
          </div>
        </form>
      )}
    </AnimatedModal>
  );
}
