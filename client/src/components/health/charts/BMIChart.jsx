// client/src/components/health/charts/BMIChart.jsx

// Calculates BMI from profile height and recorded weight.
// Displays BMI history in a dark-mode-aware Chart.js line chart.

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
import { TrendingUp, Activity } from "lucide-react";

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

export default function BMIChart({ logs, height }) {
  const { isDark } = useTheme();
  const palette = getChartPalette(isDark);

  // Keep only the latest seven weight records for BMI calculations.
  const weightLogs = (logs || [])
    .filter((log) => log.type === "weight")
    .slice(-7);

  // Normalize profile height values before calculating total height.
  const feet = Number(height?.feet) || 0;
  const inches = Number(height?.inches) || 0;

  // Convert the stored height from feet and inches into meters.
  const totalInches = feet * 12 + inches;
  const heightMeters = totalInches * 0.0254;

  // Calculate BMI independently for each available weight record.
  const bmiData =
    heightMeters > 0
      ? weightLogs.map((log) => ({
          ...log,
          bmi: Number(
            (Number(log.weight) / (heightMeters * heightMeters)).toFixed(1),
          ),
        }))
      : [];

  // Prepare chart labels and BMI values for the rendered line chart.
  const chartData = {
    labels: bmiData.map((log) => formatShortChartDate(log.createdAt)),
    datasets: [
      {
        label: "BMI (kg/m²)",
        data: bmiData.map((log) => log.bmi),
        borderColor: palette.primary,
        backgroundColor: palette.primaryFill,
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = buildBaseChartOptions(isDark, {
    yTitle: "BMI",
  });

  return (
    <div className="glass-surface flex flex-col justify-between rounded-2xl p-4 transition-all duration-150">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <TrendingUp size={20} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            BMI History
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Latest 7 calculated body mass index entries
          </p>
        </div>
      </div>

      {!heightMeters ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 text-center">
          <Activity size={36} className="text-[var(--color-muted)] opacity-60" />

          <p className="mt-3 text-sm font-medium text-[var(--color-muted)]">
            Please add your height in your profile first.
          </p>
        </div>
      ) : bmiData.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 text-center">
          <Activity size={36} className="text-[var(--color-muted)] opacity-60" />

          <p className="mt-3 text-sm font-medium text-[var(--color-muted)]">
            No weight records available yet.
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
