// client/src/components/common/HealthPulseLoader.jsx

// Renders a text-free animated ECG heartbeat wave loader tailored to MediSync's health theme.
// Uses lightweight SVG stroke-dashoffset CSS animation with Royal Blue to Sky Blue gradients.

export default function HealthPulseLoader() {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[var(--color-bg)]"
      role="status"
      aria-label="Loading"
    >
      <style>{`
        @keyframes medisync-ecg-draw {
          0% {
            stroke-dashoffset: 320;
            opacity: 0.25;
          }
          15% {
            opacity: 1;
          }
          70% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -320;
            opacity: 0.2;
          }
        }
      `}</style>

      <div className="relative flex items-center justify-center">
        {/* Soft ambient Royal Blue / Sky Blue aura */}
        <div className="absolute -inset-6 animate-pulse rounded-full bg-gradient-to-r from-[#2563EB]/20 via-[#38BDF8]/25 to-[#2563EB]/20 blur-2xl" />

        {/* Frosted-glass pill housing the animated ECG wave */}
        <div className="relative flex h-24 w-56 items-center justify-center rounded-full border border-white/25 bg-[var(--color-surface)]/55 px-6 shadow-xl backdrop-blur-xl dark:border-white/10">
          <svg
            viewBox="0 0 220 72"
            fill="none"
            className="h-14 w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="medisync-ecg-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>

              <filter id="medisync-ecg-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Faint baseline trace */}
            <path
              d="M 4 38 L 46 38 L 58 38 L 68 24 L 78 52 L 90 10 L 104 62 L 116 30 L 126 38 L 152 38 L 164 28 L 176 44 L 188 38 L 216 38"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--color-border)] opacity-60"
            />

            {/* Animated glowing gradient ECG wave */}
            <path
              d="M 4 38 L 46 38 L 58 38 L 68 24 L 78 52 L 90 10 L 104 62 L 116 30 L 126 38 L 152 38 L 164 28 L 176 44 L 188 38 L 216 38"
              stroke="url(#medisync-ecg-gradient)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#medisync-ecg-glow)"
              strokeDasharray="320"
              style={{
                animation: "medisync-ecg-draw 1.65s cubic-bezier(0.4, 0, 0.2, 1) infinite",
              }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
