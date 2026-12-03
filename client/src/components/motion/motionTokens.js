// client/src/components/motion/motionTokens.js

// Centralizes shared easing curves and duration tokens for MediSync UI motion.
// Kept separate from MotionPrimitives.jsx to preserve Vite Fast Refresh compliance.

export const EASE_STANDARD = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.16,
  base: 0.22,
  slow: 0.28,
};
