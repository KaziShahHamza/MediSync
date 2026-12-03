// client/src/components/blood/blood-request/ManagementTokenNotice.jsx

// Displays the private management token generated for an anonymous blood request.
// Uses semantic Light/Dark tokens with a prominent copy action.

import { Check, CheckCircle2, Copy, ShieldCheck } from "lucide-react";

export default function ManagementTokenNotice({
  managementToken,
  copied,
  onCopy,
}) {
  if (!managementToken) return null;

  return (
    <div className="rounded-2xl border border-[var(--color-success)]/35 bg-[var(--color-success-soft)] p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-success)]/15 text-[var(--color-success)]">
          <CheckCircle2 size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            Blood request posted!
          </h3>

          <p className="mt-1 text-sm text-[var(--color-secondary)]">
            Save this private token. You will need it to edit or delete this
            request later.
          </p>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5">
              <ShieldCheck
                size={17}
                className="shrink-0 text-[var(--color-primary)]"
              />

              <code className="min-w-0 flex-1 break-all text-xs font-semibold text-[var(--color-heading)] sm:text-sm">
                {managementToken}
              </code>
            </div>

            <button
              type="button"
              onClick={onCopy}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy Token"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
