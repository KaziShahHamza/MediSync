// client/src/utils/health/chartTheme.js

// Provides dark-mode-aware Chart.js color palettes and base configuration options.
// Keeps all health trend charts legible and cohesive across Light and Dark themes.

export function getChartPalette(isDark) {
  return {
    text: isDark ? "#f1f5f9" : "#1e293b",
    muted: isDark ? "#94a3b8" : "#64748b",
    grid: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(148, 163, 184, 0.22)",
    tooltipBg: isDark ? "#0f172a" : "#ffffff",
    tooltipBorder: isDark ? "#334155" : "#e2e8f0",
    tooltipTitle: isDark ? "#f8fafc" : "#1e293b",
    tooltipBody: isDark ? "#cbd5e1" : "#475569",
    primary: isDark ? "#60a5fa" : "#2563eb",
    primaryFill: isDark ? "rgba(96, 165, 250, 0.2)" : "rgba(37, 99, 235, 0.16)",
    accent: "#38bdf8",
    accentFill: "rgba(56, 189, 248, 0.18)",
    success: isDark ? "#22c55e" : "#16a34a",
    successFill: isDark ? "rgba(34, 197, 94, 0.2)" : "rgba(22, 163, 74, 0.16)",
    danger: isDark ? "#fb7185" : "#f43f5e",
    dangerFill: isDark ? "rgba(251, 113, 133, 0.2)" : "rgba(244, 63, 94, 0.16)",
  };
}

// Formats a date value into a short, readable chart axis label (e.g., "Dec 4").
export function formatShortChartDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// Builds reusable Chart.js options with theme-aware axes, legend, and tooltips.
export function buildBaseChartOptions(isDark, overrides = {}) {
  const palette = getChartPalette(isDark);

  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        display: true,
        labels: {
          color: palette.text,
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 8,
          boxHeight: 8,
          padding: 18,
          font: {
            size: 12,
            weight: "600",
          },
        },
        ...overrides.legend,
      },
      tooltip: {
        backgroundColor: palette.tooltipBg,
        borderColor: palette.tooltipBorder,
        borderWidth: 1,
        titleColor: palette.tooltipTitle,
        bodyColor: palette.tooltipBody,
        padding: 10,
        cornerRadius: 10,
        displayColors: true,
        ...overrides.tooltip,
      },
    },
    scales: {
      x: {
        grid: {
          color: palette.grid,
          drawBorder: false,
        },
        ticks: {
          color: palette.muted,
          font: {
            size: 11,
          },
        },
        title: overrides.xTitle
          ? {
              display: true,
              text: overrides.xTitle,
              color: palette.muted,
              font: { size: 12, weight: "600" },
            }
          : { display: false },
        ...overrides.xScale,
      },
      y: {
        grid: {
          color: palette.grid,
          drawBorder: false,
        },
        ticks: {
          color: palette.muted,
          font: {
            size: 11,
          },
          ...overrides.yTicks,
        },
        title: overrides.yTitle
          ? {
              display: true,
              text: overrides.yTitle,
              color: palette.muted,
              font: { size: 12, weight: "600" },
            }
          : { display: false },
        ...overrides.yScale,
      },
    },
  };
}
