// client/src/components/medical-record/MedicalRecordModal.jsx

// Displays an animated, dark-mode-aware medical record detail modal.
// Formats Markdown AI summaries cleanly and opens a full-size image lightbox on click.

import { useEffect, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Expand,
  FileText,
  Sparkles,
  X,
} from "lucide-react";

import { AnimatedModal } from "../motion/MotionPrimitives";

// Renders inline **bold** segments safely without dangerouslySetInnerHTML.
function renderInlineMarkdown(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong
          key={index}
          className="font-semibold text-[var(--color-heading)]"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }

    return part;
  });
}

// Formats Markdown-style AI summaries (headings, bullet lists, paragraphs) cleanly.
function FormattedAiSummary({ text }) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const blocks = [];
  let currentList = [];

  function flushList() {
    if (currentList.length > 0) {
      blocks.push({ type: "list", items: currentList });
      currentList = [];
    }
  }

  for (const line of lines) {
    if (/^[-*•]\s+/.test(line)) {
      currentList.push(line.replace(/^[-*•]\s+/, ""));
    } else if (/^#{1,3}\s+/.test(line)) {
      flushList();
      blocks.push({ type: "heading", content: line.replace(/^#{1,3}\s+/, "") });
    } else {
      flushList();
      blocks.push({ type: "paragraph", content: line });
    }
  }
  flushList();

  return (
    <div className="space-y-3.5 text-sm leading-relaxed text-[var(--color-text)]">
      {blocks.map((block, blockIndex) => {
        if (block.type === "heading") {
          return (
            <h4
              key={blockIndex}
              className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]"
            >
              {renderInlineMarkdown(block.content)}
            </h4>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={blockIndex} className="space-y-2">
              {block.items.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                  <span className="min-w-0 flex-1">
                    {renderInlineMarkdown(item)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={blockIndex} className="text-[var(--color-secondary)]">
            {renderInlineMarkdown(block.content)}
          </p>
        );
      })}
    </div>
  );
}

export default function MedicalRecordModal({ record, onClose, config }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Closes the lightbox first or the detail modal on Escape key.
  useEffect(() => {
    if (!record) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [record, lightboxOpen, onClose]);

  return (
    <>
      <AnimatedModal
        open={Boolean(record)}
        onBackdropClick={onClose}
        ariaLabelledBy="medical-record-modal-title"
        panelClassName="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
      >
        {record && (
          <>
            {/* Modal header with document badge, title, date, and close button. */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-xs">
                  <FileText size={18} />
                </div>

                <div className="min-w-0">
                  <h2
                    id="medical-record-modal-title"
                    className="truncate text-lg font-semibold text-[var(--color-heading)]"
                  >
                    {record.title}
                  </h2>

                  <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                    Uploaded {new Date(record.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)]"
                aria-label="Close document details"
              >
                <X size={20} />
              </button>
            </div>

            {/* Two-column body: click-to-enlarge image + AI Summary sidebar. */}
            <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-5 sm:p-6 lg:grid-cols-[1.2fr_0.95fr]">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group relative flex min-h-72 w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4 transition hover:border-[var(--color-border-accent)]"
                aria-label={`Open full-size image of ${record.title}`}
              >
                <img
                  src={record.imageUrl}
                  alt={record.title}
                  className="max-h-[64vh] max-w-full rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />

                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-2.5 py-1.5 text-xs font-medium text-[var(--color-heading)] shadow-sm backdrop-blur-xs">
                  <Expand size={13} className="text-[var(--color-primary)]" />
                  Click to enlarge
                </span>
              </button>

              <aside className="flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-5">
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Sparkles size={16} />
                  </div>

                  <h3 className="text-sm font-semibold text-[var(--color-heading)]">
                    AI Summary
                  </h3>
                </div>

                <div className="flex-1">
                  {record.aiSummary ? (
                    <FormattedAiSummary text={record.aiSummary} />
                  ) : (
                    <div className="flex gap-3 rounded-xl border border-[var(--color-warning)]/30 bg-[var(--color-warning-soft)] p-4">
                      <AlertCircle
                        size={18}
                        className="mt-0.5 shrink-0 text-[var(--color-warning)]"
                      />

                      <div>
                        <p className="text-sm font-semibold text-[var(--color-heading)]">
                          AI summary unavailable
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[var(--color-secondary)]">
                          This {config.singular} was uploaded successfully, but
                          its AI analysis could not be completed.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Yellowish medical disclaimer warning banner. */}
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--color-warning)]/40 bg-[var(--color-warning-soft)] p-3.5">
                  <AlertTriangle
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--color-warning)]"
                  />

                  <p className="text-xs leading-5 font-medium text-[var(--color-warning)]">
                    AI-generated summaries are for informational purposes and
                    may not accurately interpret all medical information. Always
                    consult a qualified healthcare professional.
                  </p>
                </div>
              </aside>
            </div>
          </>
        )}
      </AnimatedModal>

      {/* Full-size image lightbox modal. */}
      <AnimatedModal
        open={Boolean(record) && lightboxOpen}
        onBackdropClick={() => setLightboxOpen(false)}
        ariaLabel={
          record ? `${record.title} full-size image` : "Full-size image"
        }
        panelClassName="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-2xl"
      >
        <button
          type="button"
          onClick={() => setLightboxOpen(false)}
          className="absolute top-3 right-3 z-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-2 text-[var(--color-heading)] shadow-md backdrop-blur-xs transition hover:bg-[var(--color-surface-muted)]"
          aria-label="Close full-size image"
        >
          <X size={18} />
        </button>

        {record && (
          <img
            src={record.imageUrl}
            alt={record.title}
            className="max-h-[85vh] w-auto max-w-full rounded-xl object-contain"
          />
        )}
      </AnimatedModal>
    </>
  );
}
