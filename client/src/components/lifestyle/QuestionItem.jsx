// client/src/components/lifestyle/QuestionItem.jsx

// Renders an individual lifestyle questionnaire item with theme-aware option cards.
// Handles single and multiple selections and optional score visibility.

// Formats a score value with a positive sign when appropriate.
function formatPoints(points) {
  return points > 0 ? `+${points}` : `${points}`;
}

// Calculates the points contributed by the selected questionnaire options.
function getSelectedPoints(question, selectedValue) {
  if (question.type === "multi") {
    if (!Array.isArray(selectedValue) || selectedValue.length === 0) {
      return null;
    }

    const selectedOptions = question.options.filter((option) =>
      selectedValue.includes(option.label),
    );

    const totalPoints = selectedOptions.reduce(
      (sum, option) => sum + option.points,
      0,
    );

    return {
      totalPoints,
      count: selectedOptions.length,
    };
  }

  if (!selectedValue) {
    return null;
  }

  const selectedOption = question.options.find(
    (option) => option.label === selectedValue,
  );

  return selectedOption
    ? {
        totalPoints: selectedOption.points,
        count: 1,
      }
    : null;
}

export function QuestionItem({
  question,
  index,
  answers,
  showScoring,
  onAnswerChange,
}) {
  const selectedValue = answers[question.id];
  const isMulti = question.type === "multi";
  const maxSelections = question.maxSelections ?? 3;
  const selectedCount = Array.isArray(selectedValue) ? selectedValue.length : 0;
  const selectionLimitReached = isMulti && selectedCount >= maxSelections;
  const selectedPoints = getSelectedPoints(question, selectedValue);

  // Handles adding and removing single or multiple answer selections.
  const handleOptionChange = (optionLabel) => {
    if (isMulti) {
      const currentValues = Array.isArray(selectedValue) ? selectedValue : [];
      const isSelected = currentValues.includes(optionLabel);

      if (isSelected) {
        onAnswerChange(
          question.id,
          currentValues.filter((value) => value !== optionLabel),
        );
        return;
      }

      if (currentValues.length >= maxSelections) {
        return;
      }

      onAnswerChange(question.id, [...currentValues, optionLabel]);
      return;
    }

    onAnswerChange(question.id, optionLabel);
  };

  return (
    <div className="py-6 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold leading-6 text-[var(--color-heading)] sm:text-base">
            {index + 1}. {question.question}
          </h3>

          {question.subtext && (
            <p className="mt-1 text-xs text-[var(--color-muted)] sm:text-sm">
              {question.subtext}
            </p>
          )}

          {isMulti && (
            <p className="mt-1.5 text-xs font-medium text-[var(--color-primary)]">
              {selectedCount > 0
                ? `${selectedCount} of ${maxSelections} selected`
                : `Select up to ${maxSelections} options`}
            </p>
          )}
        </div>

        {selectedPoints && (
          <span className="shrink-0 rounded-full bg-[var(--color-primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
            {isMulti
              ? `${formatPoints(selectedPoints.totalPoints)} pts`
              : `${formatPoints(selectedPoints.totalPoints)} pts`}
          </span>
        )}
      </div>

      {/* Renders the available radio or checkbox answer options. */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {question.options.map((option) => {
          const isSelected = isMulti
            ? Array.isArray(selectedValue) &&
              selectedValue.includes(option.label)
            : selectedValue === option.label;

          const inputId = `${question.id}-${index}-${option.label}`;

          return (
            <label
              key={option.label}
              htmlFor={inputId}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition ${
                isSelected
                  ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] ring-1 ring-[var(--color-primary)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:border-[var(--color-border-accent)]"
              } ${
                isMulti && !isSelected && selectionLimitReached
                  ? "cursor-not-allowed opacity-50"
                  : ""
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <input
                  id={inputId}
                  type={isMulti ? "checkbox" : "radio"}
                  name={isMulti ? question.id : `question-${question.id}`}
                  value={option.label}
                  checked={isSelected}
                  disabled={isMulti && !isSelected && selectionLimitReached}
                  onChange={() => handleOptionChange(option.label)}
                  className="h-4 w-4 shrink-0 accent-[var(--color-primary)]"
                />

                <span
                  className={`text-sm ${
                    isSelected
                      ? "font-semibold text-[var(--color-heading)]"
                      : "text-[var(--color-secondary)]"
                  }`}
                >
                  {option.label}
                </span>
              </span>

              {showScoring && (
                <span
                  className={`shrink-0 text-xs font-semibold ${
                    option.points < 0
                      ? "text-[var(--color-danger)]"
                      : "text-[var(--color-primary)]"
                  }`}
                >
                  {formatPoints(option.points)}
                </span>
              )}
            </label>
          );
        })}
      </div>

      {/* Explains how selected answers affect scoring when enabled. */}
      {showScoring && (
        <div className="mt-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2.5">
          <p className="text-xs leading-5 text-[var(--color-muted)]">
            {isMulti
              ? "Selected options are combined and contribute to this category score."
              : "The selected option contributes the displayed points to the category score."}
          </p>
        </div>
      )}
    </div>
  );
}
