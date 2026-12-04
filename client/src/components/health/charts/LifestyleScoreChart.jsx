// client/src/components/health/charts/LifestyleScoreChart.jsx

// Displays the user's latest lifestyle assessment scores over time.
// Uses dark-mode-aware Chart.js styling and shows score and grade details in tooltips.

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
import { Activity } from "lucide-react";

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

export default function LifestyleScoreChart({ assessments }) {
  const { isDark } = useTheme();
  const palette = getChartPalette(isDark);

  // Keep dated assessments sorted chronologically and limit them to seven.
  const lifestyleAssessments = [...(assessments || [])]
    .filter((assessment) => assessment?.assessedAt)
    .sort((a, b) => new Date(a.assessedAt) - new Date(b.assessedAt))
    .slice(-7);

  // Prepare chart labels and score values from the selected assessments.
  const chartData = {
    labels: lifestyleAssessments.map((assessment) =>
      formatShortChartDate(assessment.assessedAt),
    ),
    datasets: [
      {
        label: "Lifestyle Score",
        data: lifestyleAssessments.map(
          (assessment) => Number(assessment.totalScore) || 0,
        ),
        borderColor: palette.primary,
        backgroundColor: palette.primaryFill,
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  // Configure score range, axis labels, and assessment tooltip details.
  const chartOptions = buildBaseChartOptions(isDark, {
    xTitle: "Assessment Date",
    yTitle: "Score",
    yScale: {
      min: 0,
      max: 100,
    },
    yTicks: {
      stepSize: 20,
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const assessment = lifestyleAssessments[context.dataIndex];
          return `Score: ${assessment.totalScore} / 100`;
        },
        afterLabel: (context) => {
          const assessment = lifestyleAssessments[context.dataIndex];
          return `Grade: ${assessment.grade}`;
        },
      },
    },
  });

  return (
    <div className="glass-surface flex flex-col justify-between rounded-2xl p-4 transition-all duration-150">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <Activity size={20} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            Lifestyle Score History
          </h3>

          <p className="text-xs text-[var(--color-muted)]">
            Track how your lifestyle score changes over time
          </p>
        </div>
      </div>

      {lifestyleAssessments.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 text-center">
          <Activity size={36} className="text-[var(--color-muted)] opacity-60" />

          <p className="mt-3 text-sm font-medium text-[var(--color-muted)]">
            No lifestyle assessments available yet.
          </p>

          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Complete and save an assessment to start tracking your score.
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
