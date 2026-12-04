// client/src/components/motion/MotionPrimitives.jsx

// Provides lightweight motion/react wrappers powered by LazyMotion + domAnimation.
// Keeps animations minimal, fast, and automatically disabled for prefers-reduced-motion.
// Centralizes shared transitions so all redesigned MediSync pages feel cohesive.

import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m as Motion,
} from "motion/react";

import { EASE_STANDARD, MOTION_DURATION } from "./motionTokens";

// Wraps the application with LazyMotion and OS reduced-motion enforcement.
export function MotionRoot({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}

// Applies a subtle fade and 8px upward settle when a page mounts.
export function PageTransition({ children, className = "" }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.base, ease: EASE_STANDARD }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

// Reveals a content section once with a subtle upward slide when scrolled into view.
export function FadeInSection({ children, className = "", delay = 0 }) {
  return (
    <Motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.34, delay, ease: EASE_STANDARD }}
      className={className}
    >
      {children}
    </Motion.section>
  );
}

// Coordinates gentle staggered slide-in timing for card grids or lists.
// Uses animate="visible" (not once-only whileInView) so dynamically added items always animate in.
export function StaggerList({ children, className = "" }) {
  return (
    <Motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.04,
          },
        },
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

// Individual item inside a StaggerList container.
export function StaggerItem({ children, className = "" }) {
  return (
    <Motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.3, ease: EASE_STANDARD },
        },
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

// Subtle interactive surface with gentle hover lift and tap feedback.
export function InteractiveCard({ children, className = "", ...props }) {
  return (
    <Motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: MOTION_DURATION.fast, ease: EASE_STANDARD }}
      className={className}
      {...props}
    >
      {children}
    </Motion.div>
  );
}

// Animates modal backdrop fade and dialog scale/settle on open and close.
export function AnimatedModal({
  open,
  onBackdropClick,
  ariaLabel,
  ariaLabelledBy,
  panelClassName = "",
  children,
}) {
  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_STANDARD }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4 dark:bg-slate-950/45"
          onMouseDown={onBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: EASE_STANDARD }}
            className={panelClassName}
            onMouseDown={(event) => event.stopPropagation()}
          >
            {children}
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
