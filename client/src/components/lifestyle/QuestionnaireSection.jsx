// client/src/components/lifestyle/QuestionnaireSection.jsx

// Renders stepped category pills and categorized questionnaire cards.
// Allows users to focus on one lifestyle category at a time or view all categories.

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import { QuestionItem } from "./QuestionItem";

// Renders questionnaire cards with interactive category navigation pills.
export function Questionnaire({
  categories,
  questions,
  answers,
  categoryResults,
  showScoring,
  onAnswerChange,
  onViewBreakdown,
}) {
  const sectionTopRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(
    () => categories[0] || "all",
  );

  const selectCategoryAndScroll = (nextCategory) => {
    setSelectedCategory(nextCategory);
    sectionTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeCategory =
    selectedCategory === "all" || categories.includes(selectedCategory)
      ? selectedCategory
      : categories[0] || "all";

  const visibleCategories =
    activeCategory === "all" ? categories : [activeCategory];

  const currentIndex = categories.indexOf(activeCategory);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < categories.length - 1;

  return (
    <div ref={sectionTopRef} className="scroll-mt-20 space-y-5">
      {/* Category step pills for focused navigation. */}
      <div className="glass-surface flex flex-wrap items-center gap-2 rounded-2xl p-3">
        {categories.map((category) => {
          const catQuestions = questions.filter((q) => q.category === category);
          const answeredInCat = catQuestions.filter((q) => {
            const val = answers[q.id];
            return Array.isArray(val) ? val.length > 0 : Boolean(val);
          }).length;
          const isComplete =
            catQuestions.length > 0 && answeredInCat === catQuestions.length;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-secondary)] hover:border-[var(--color-border-accent)]"
              }`}
            >
              {isComplete && (
                <CheckCircle2 size={13} className="text-[var(--color-primary)]" />
              )}
              <span>{category}</span>
              <span className="text-[11px] opacity-75">
                {answeredInCat}/{catQuestions.length}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`inline-flex items-center rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
            activeCategory === "all"
              ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
              : "border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-muted)] hover:text-[var(--color-heading)]"
          }`}
        >
          Show All
        </button>
      </div>

      {/* Render the selected category (or all categories). */}
      {visibleCategories.map((category) => {
        const categoryQuestions = questions.filter(
          (question) => question.category === category,
        );
        const result = categoryResults[category];

        return (
          <section
            key={category}
            className="glass-surface rounded-2xl p-4 transition-all duration-150"
          >
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)]">
                  Lifestyle Category
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-[var(--color-heading)] sm:text-xl">
                  {category}
                </h2>
              </div>

              {result && (
                <div className="glass-surface rounded-xl px-3.5 py-2 text-right">
                  <p className="text-[11px] font-medium text-[var(--color-muted)]">
                    Category Score
                  </p>
                  <p className="text-base font-bold tabular-nums text-[var(--color-heading)]">
                    {result.score}{" "}
                    <span className="text-xs font-medium text-[var(--color-muted)]">
                      / {result.max}
                    </span>
                  </p>
                </div>
              )}
            </div>

            <div className="divide-y divide-[var(--color-border)]">
              {categoryQuestions.map((question, index) => (
                <QuestionItem
                  key={question.id}
                  question={question}
                  index={index}
                  answers={answers}
                  showScoring={showScoring}
                  onAnswerChange={onAnswerChange}
                />
              ))}
            </div>

            {/* Stepper footer when viewing one category at a time. */}
            {activeCategory !== "all" && (
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                <button
                  type="button"
                  disabled={!hasPrev}
                  onClick={() =>
                    hasPrev &&
                    selectCategoryAndScroll(categories[currentIndex - 1])
                  }
                  className="glass-surface inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--color-heading)] transition hover:!border-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft size={14} />
                  Previous
                </button>

                {hasNext ? (
                  <button
                    type="button"
                    onClick={() =>
                      selectCategoryAndScroll(categories[currentIndex + 1])
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
                  >
                    Next Category
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onViewBreakdown}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
                  >
                    View Breakdown
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
