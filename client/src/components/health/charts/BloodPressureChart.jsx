// client/src/components/health/charts/BloodPressureChart.jsx

// Renders the latest blood pressure readings as a dark-mode-aware Chart.js line chart.
// Filters blood pressure logs and displays systolic and diastolic values.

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
import { HeartPulse, Activity } from "lucide-react";

import { useTheme } from "../../../context/ThemeContext";
import {
  buildBaseChartOptions,
  formatShortChartDate,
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

export default function BloodPressureChart({ logs }) {
  const { isDark } = useTheme();
  const palette = getChartPalette(isDark);

  // Keep only blood pressure records and limit the chart to the latest seven.
  const bpLogs = logs.filter((log) => log.type === "bp").slice(-7);

  // Build chart labels and datasets from the filtered blood pressure records.
  const chartData = {
    labels: bpLogs.map((log) => formatShortChartDate(log.createdAt)),
    datasets: [
      {
        label: "Systolic (mmHg)",
        data: bpLogs.map((log) => log.High),
        borderColor: palette.danger,
        backgroundColor: palette.dangerFill,
        tension: 0.25,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: "Diastolic (mmHg)",
        data: bpLogs.map((log) => log.Low),
        borderColor: palette.primary,
        backgroundColor: palette.primaryFill,
        tension: 0.25,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = buildBaseChartOptions(isDark, {
    yTitle: "mmHg",
  });

  return (
    <div className="glass-surface flex flex-col justify-between rounded-2xl p-4 transition-all duration-150">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
          <HeartPulse size={20} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            Blood Pressure History
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Latest 7 recorded systolic & diastolic entries
          </p>
        </div>
      </div>

      {bpLogs.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 text-center">
          <Activity size={36} className="text-[var(--color-muted)] opacity-60" />

          <p className="mt-3 text-sm font-medium text-[var(--color-muted)]">
            No blood pressure records available yet.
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
