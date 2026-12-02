// client/src/components/motion/MotionPrimitives.jsx

// Provides lightweight motion/react wrappers powered by LazyMotion + domAnimation.
// Keeps animations minimal, fast, and automatically disabled for prefers-reduced-motion.
// Centralizes shared transitions so all redesigned MediSync pages feel cohesive.

import { LazyMotion, MotionConfig, domAnimation, m as Motion } from "motion/react";

// Shared clinical-grade easing curve for crisp, restrained UI motion.
const EASE_STANDARD = [0.22, 1, 0.36, 1];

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
      transition={{ duration: 0.22, ease: EASE_STANDARD }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

// Reveals a content section once when it enters the viewport.
export function FadeInSection({ children, className = "", delay = 0 }) {
  return (
    <Motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.28, delay, ease: EASE_STANDARD }}
      className={className}
    >
      {children}
    </Motion.section>
  );
}

// Coordinates gentle staggered entrance timing for card grids or lists.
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
        hidden: { opacity: 0, y: 8 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.22, ease: EASE_STANDARD },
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
      transition={{ duration: 0.16, ease: EASE_STANDARD }}
      className={className}
      {...props}
    >
      {children}
    </Motion.div>
  );
}
