// client/src/pages/Dashboard.jsx

// Renders the main MediSync dashboard with greeting, AI summary, vitals, records, and shortcuts.
// Wraps sections in lightweight motion primitives while keeping all data fetching in useDashboard.

import { useAuth } from "../context/AuthContext";
import { useLifestyle } from "../context/LifestyleContext";

import useDashboard from "../hooks/useDashboard";

import { FadeInSection, PageTransition } from "../components/motion/MotionPrimitives";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardSummary from "../components/dashboard/DashboardSummary";
import DashboardHealthOverview from "../components/dashboard/DashboardHealthOverview";
import DashboardCareOverview from "../components/dashboard/DashboardCareOverview";
import DashboardRecords from "../components/dashboard/DashboardRecords";
import DashboardExports from "../components/dashboard/DashboardExports";
import DashboardNearbyServices from "../components/dashboard/DashboardNearbyServices";
import DashboardQuickActions from "../components/dashboard/DashboardQuickActions";

// Provides the aggregated dashboard view for authenticated users.
export default function Dashboard() {
  const { user } = useAuth();
  const { latestAssessment } = useLifestyle();

  const {
    data,
    aiSummary,
    aiGeneratedAt,
    aiLoading,
    aiGenerating,
    aiMessage,
    pdfLoading,
    time,
    greeting,
    handleGenerateSummary,
    handleExportPDF,
  } = useDashboard();

  // Displays a structured skeleton matching the dashboard layout while loading.
  if (!data) {
    return (
      <div className="container py-5 sm:py-6 space-y-6">
        <div className="skeleton-card h-24 rounded-2xl" />
        <div className="grid gap-5 xl:grid-cols-[6fr_4fr]">
          <div className="skeleton-card h-56 rounded-2xl" />
          <div className="skeleton-card h-56 rounded-2xl" />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="skeleton-card h-36 rounded-2xl" />
          <div className="skeleton-card h-36 rounded-2xl" />
          <div className="skeleton-card h-36 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <PageTransition className="container py-5 sm:py-6 space-y-7">
      {/* Compact dynamic time-of-day greeting hero. */}
      <DashboardHeader user={user} greeting={greeting} time={time} />

      {/* AI and lifestyle summary section. */}
      <section>
        <DashboardSummary
          aiSummary={aiSummary}
          aiGeneratedAt={aiGeneratedAt}
          aiLoading={aiLoading}
          aiGenerating={aiGenerating}
          aiMessage={aiMessage}
          onGenerateSummary={handleGenerateSummary}
          latestAssessment={latestAssessment}
        />
      </section>

      {/* Latest health metrics and trends. */}
      <FadeInSection>
        <DashboardHealthOverview health={data.health} />
      </FadeInSection>

      {/* Read-only active medicines and saved doctors overview. */}
      <FadeInSection>
        <DashboardCareOverview
          activeMedicines={data.activeMedicines}
          doctors={data.doctors}
        />
      </FadeInSection>

      {/* Interactive read-only prescriptions and lab reports overview. */}
      <FadeInSection>
        <DashboardRecords
          prescriptions={data.prescriptions}
          reports={data.reports}
        />
      </FadeInSection>

      {/* Dedicated PDF export card for Health Report and Emergency Card. */}
      <FadeInSection>
        <DashboardExports
          pdfLoading={pdfLoading}
          onExportPDF={handleExportPDF}
        />
      </FadeInSection>

      {/* Quick access to nearby healthcare services through Google Maps. */}
      <FadeInSection>
        <DashboardNearbyServices />
      </FadeInSection>

      {/* Navigation shortcuts for common dashboard actions. */}
      <FadeInSection>
        <DashboardQuickActions />
      </FadeInSection>
    </PageTransition>
  );
}
