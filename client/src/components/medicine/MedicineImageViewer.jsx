// client/src/components/medicine/MedicineImageViewer.jsx

// Displays a medicine image that opens in a full-size animated lightbox on click.
// Provides an accessible fallback when no image is available.

import { useState } from "react";
import { Expand, ImageOff, X } from "lucide-react";

import { AnimatedModal } from "../motion/MotionPrimitives";

export default function MedicineImageViewer({ imageUrl, medicineName }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Shows an empty state when the medicine has no image.
  if (!imageUrl) {
    return (
      <div className="flex h-full min-h-72 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]">
        <div className="text-center">
          <ImageOff size={38} className="mx-auto text-[var(--color-muted)]" />

          <p className="mt-3 text-sm font-medium text-[var(--color-heading)]">
            No medicine image
          </p>

          <p className="mt-1 text-xs text-[var(--color-muted)]">
            No photo was added for this medicine.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        className="group relative flex h-full min-h-72 w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-5 transition hover:border-[var(--color-border-accent)]"
        aria-label={`Open full-size image of ${medicineName || "medicine"}`}
      >
        <img
          src={imageUrl}
          alt={medicineName || "Medicine"}
          className="max-h-[440px] max-w-full rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.02]"
        />

        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-2.5 py-1.5 text-xs font-medium text-[var(--color-heading)] shadow-sm backdrop-blur-xs">
          <Expand size={13} className="text-[var(--color-primary)]" />
          Click to enlarge
        </span>
      </button>

      {/* Full-size image lightbox modal. */}
      <AnimatedModal
        open={lightboxOpen}
        onBackdropClick={() => setLightboxOpen(false)}
        ariaLabel={`${medicineName || "Medicine"} full-size image`}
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

        <img
          src={imageUrl}
          alt={medicineName || "Medicine"}
          className="max-h-[85vh] w-auto max-w-full rounded-xl object-contain"
        />
      </AnimatedModal>
    </>
  );
}
