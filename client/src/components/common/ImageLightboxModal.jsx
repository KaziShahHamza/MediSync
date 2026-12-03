// client/src/components/common/ImageLightboxModal.jsx

// Renders a frosted-glass full-size image lightbox with zoom and drag-to-pan controls.
// Reused by Medicine, Prescription, and Report modals on both mobile and desktop.

import { useRef, useState } from "react";
import { RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

import { AnimatedModal } from "../motion/MotionPrimitives";

export default function ImageLightboxModal({ open, imageUrl, title, onClose }) {
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef(null);
  const dragOriginRef = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });

  const handleClose = () => {
    setZoom(1);
    setIsDragging(false);
    onClose();
  };

  const handleZoomIn = () => {
    setZoom((value) => Math.min(Number((value + 0.25).toFixed(2)), 3));
  };

  const handleZoomOut = () => {
    setZoom((value) => Math.max(Number((value - 0.25).toFixed(2)), 0.75));
  };

  // Starts click-and-drag panning when the image is zoomed above 100%.
  const handleMouseDown = (event) => {
    const viewport = viewportRef.current;
    if (!viewport || zoom <= 1) {
      return;
    }

    event.preventDefault();
    setIsDragging(true);
    dragOriginRef.current = {
      x: event.clientX,
      y: event.clientY,
      scrollLeft: viewport.scrollLeft,
      scrollTop: viewport.scrollTop,
    };
  };

  // Pans the scrollable viewport while dragging.
  const handleMouseMove = (event) => {
    const viewport = viewportRef.current;
    if (!isDragging || !viewport) {
      return;
    }

    const deltaX = event.clientX - dragOriginRef.current.x;
    const deltaY = event.clientY - dragOriginRef.current.y;

    viewport.scrollLeft = dragOriginRef.current.scrollLeft - deltaX;
    viewport.scrollTop = dragOriginRef.current.scrollTop - deltaY;
  };

  const stopDragging = () => {
    if (isDragging) {
      setIsDragging(false);
    }
  };

  const canDrag = zoom > 1;

  return (
    <AnimatedModal
      open={open && Boolean(imageUrl)}
      onBackdropClick={handleClose}
      ariaLabel={title ? `${title} full-size image` : "Full-size image"}
      panelClassName="glass-modal-panel relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
    >
      {/* Sticky frosted toolbar with zoom controls and close button. */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--color-border)] bg-transparent px-3.5 py-2.5 sm:px-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 0.75}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 text-[var(--color-heading)] transition hover:bg-[var(--color-surface-muted)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut size={17} />
          </button>

          <button
            type="button"
            onClick={() => setZoom(1)}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-2.5 text-xs font-semibold tabular-nums text-[var(--color-heading)] transition hover:bg-[var(--color-surface-muted)]"
            aria-label="Reset zoom"
            title="Reset zoom"
          >
            <span>{Math.round(zoom * 100)}%</span>
            {zoom !== 1 && <RotateCcw size={12} />}
          </button>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 3}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 text-[var(--color-heading)] transition hover:bg-[var(--color-surface-muted)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn size={17} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 text-[var(--color-heading)] transition hover:bg-[var(--color-surface-muted)]"
          aria-label="Close full-size image"
        >
          <X size={18} />
        </button>
      </div>

      {/* Scrollable and draggable viewport for zoomed images on mobile and desktop. */}
      {imageUrl && (
        <div
          ref={viewportRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`min-h-0 flex-1 overflow-auto p-3 select-none sm:p-4 ${
            canDrag ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
          }`}
        >
          <div className="flex min-h-full min-w-full items-center justify-center">
            <img
              src={imageUrl}
              alt={title || "Full-size preview"}
              draggable={false}
              style={{
                width: `${Math.round(zoom * 100)}%`,
                maxWidth: zoom > 1 ? "none" : "100%",
              }}
              className="max-h-none rounded-xl object-contain transition-[width] duration-150"
            />
          </div>
        </div>
      )}
    </AnimatedModal>
  );
}
