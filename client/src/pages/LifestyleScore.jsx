// client/src/pages/LifestyleScore.jsx

// Renders the MediSync lifestyle assessment page in a single unified flow.
// Combines stepped category questions, live score sidebar, breakdown, and saved history.

import { useAuth } from "../context/AuthContext";
import { useLifestyle } from "../context/LifestyleContext";

import useLifestyleAssessment from "../hooks/useLifestyleAssessment";

import {
  FadeInSection,
  PageTransition,
} from "../components/motion/MotionPrimitives";
import LifestyleHeader from "../components/lifestyle/LifestyleHeader";
import { StickyScoreBar } from "../components/lifestyle/ScoreHeader";
import { Questionnaire } from "../components/lifestyle/QuestionnaireSection";
import {
  AssessmentResult,
  GradeReference,
} from "../components/lifestyle/assessment/AssessmentResults";
import AssessmentControls from "../components/lifestyle/assessment/AssessmentControls";
import AssessmentHistory from "../components/lifestyle/assessment/AssessmentHistory";

import { QUESTIONS } from "../data/lifestyleQuestions";

// Provides the complete lifestyle assessment workflow on one cohesive page.
export default function LifestyleScore() {
  const { user } = useAuth();

  const {
    latestAssessment,
    assessments,
    saving,
    error: lifestyleError,
    saveAssessment,
  } = useLifestyle();

  const {
    answers,
    showScoring,
    setShowScoring,
    categories,
    categoryResults,
    totalScore,
    grade,
    feedback,
    answeredCount,
    saveMessage,
    saveError,
    handleAnswerChange,
    resetAssessment,
    handleSaveAssessment,
  } = useLifestyleAssessment({
    user,
    saveAssessment,
  });

  const scrollToBreakdown = () => {
    document
      .getElementById("lifestyle-breakdown")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PageTransition className="container py-5 sm:py-6 space-y-7">
      <LifestyleHeader />

      {/* Questionnaire and sticky live score/controls sidebar. */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <Questionnaire
            categories={categories}
            questions={QUESTIONS}
            answers={answers}
            categoryResults={categoryResults}
            showScoring={showScoring}
            onAnswerChange={handleAnswerChange}
            onViewBreakdown={scrollToBreakdown}
          />
        </div>

        <aside className="min-w-0 space-y-5 lg:sticky lg:top-24">
          <StickyScoreBar
            totalScore={totalScore}
            grade={grade}
            answeredCount={answeredCount}
            totalQuestions={QUESTIONS.length}
          />

          <AssessmentControls
            user={user}
            saving={saving}
            showScoring={showScoring}
            saveMessage={saveMessage}
            saveError={saveError}
            lifestyleError={lifestyleError}
            onShowScoringChange={setShowScoring}
            onSave={handleSaveAssessment}
            onReset={resetAssessment}
          />
        </aside>
      </div>

      {/* Breakdown (left) and Saved History (right) aligned to the desktop two-column grid. */}
      <FadeInSection
        className={`grid items-start gap-6 ${
          user ? "lg:grid-cols-[minmax(0,1fr)_340px]" : ""
        }`}
      >
        <div id="lifestyle-breakdown" className="min-w-0 scroll-mt-24 space-y-6">
          <AssessmentResult
            totalScore={totalScore}
            grade={grade}
            feedback={feedback}
            categoryResults={categoryResults}
          />

          <GradeReference />
        </div>

        {user && (
          <div className="min-w-0">
            <AssessmentHistory
              latestAssessment={latestAssessment}
              assessments={assessments}
            />
          </div>
        )}
      </FadeInSection>
    </PageTransition>
  );
}
