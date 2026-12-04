// client/src/components/health/charts/BloodSugarChart.jsx

// Renders blood sugar history grouped by calendar date in a dark-mode-aware line chart.
// Supports fasting, post-meal, and random glucose readings.

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Droplets, Activity } from "lucide-react";

import { useTheme } from "../../../context/ThemeContext";
import {
  buildBaseChartOptions,
  getChartPalette,
} from "../../../utils/health/chartTheme";

// Register the Chart.js components required by the line chart.
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
);

function getRecordedDate(log) {
  return log.recordedAt || log.createdAt;
}

function getCalendarDate(log) {
  const value = getRecordedDate(log);

  if (!value) return null;

  // Preserve the calendar date directly for the newer date-only format.
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  // Convert older timestamp-based records into a local calendar date.
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatChartDate(dateString) {
  const [year, month, day] = dateString.split("-");
  const date = new Date(Number(year), Number(month) - 1, Number(day));

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function BloodSugarChart({ logs }) {
  const { isDark } = useTheme();
  const palette = getChartPalette(isDark);

  // Select valid glucose records with supported measurement timings.
  const diabetesLogs = (logs || []).filter(
    (log) =>
      log.type === "diabetes" &&
      log.glucose != null &&
      log.glucoseTiming &&
      ["fasting", "postMeal", "random"].includes(log.glucoseTiming),
  );

  // Group readings by calendar date and glucose measurement timing.
  const groupedByDate = {};

  diabetesLogs.forEach((log) => {
    const date = getCalendarDate(log);

    if (!date) return;

    if (!groupedByDate[date]) {
      groupedByDate[date] = {
        fasting: null,
        postMeal: null,
        random: null,
      };
    }

    const existingLog = groupedByDate[date][log.glucoseTiming];

    // Keep the latest saved reading for each date and measurement timing.
    if (
      !existingLog ||
      new Date(log.createdAt).getTime() >
        new Date(existingLog.createdAt).getTime()
    ) {
      groupedByDate[date][log.glucoseTiming] = log;
    }
  });

  // Sort dates chronologically and display only the latest seven days.
  const dates = Object.keys(groupedByDate)
    .sort((a, b) => a.localeCompare(b))
    .slice(-7);

  // Build separate chart series for each supported glucose timing.
  const chartData = {
    labels: dates.map(formatChartDate),
    datasets: [
      {
        label: "Fasting",
        data: dates.map((date) =>
          groupedByDate[date].fasting
            ? groupedByDate[date].fasting.glucose
            : null,
        ),
        borderColor: palette.primary,
        backgroundColor: palette.primaryFill,
        tension: 0.3,
        spanGaps: false,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: "2h After Meal",
        data: dates.map((date) =>
          groupedByDate[date].postMeal
            ? groupedByDate[date].postMeal.glucose
            : null,
        ),
        borderColor: palette.success,
        backgroundColor: palette.successFill,
        tension: 0.3,
        spanGaps: false,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: "Random",
        data: dates.map((date) =>
          groupedByDate[date].random
            ? groupedByDate[date].random.glucose
            : null,
        ),
        borderColor: palette.accent,
        backgroundColor: palette.accentFill,
        tension: 0.3,
        spanGaps: false,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = buildBaseChartOptions(isDark, {
    yTitle: "mmol/L",
  });

  return (
    <div className="glass-surface flex flex-col justify-between rounded-2xl p-4 transition-all duration-150">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
          <Droplets size={20} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            Blood Sugar History
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Latest 7 days grouped by measurement timing
          </p>
        </div>
      </div>

      {dates.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 text-center">
          <Activity size={36} className="text-[var(--color-muted)] opacity-60" />

          <p className="mt-3 text-sm font-medium text-[var(--color-muted)]">
            No blood sugar records available yet.
          </p>
        </div>
      ) : (
        <div className="h-80">
          <Line data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
}
