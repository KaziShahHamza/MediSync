// client/src/utils/lifestyle/lifestyleValidation.js

// Validates lifestyle assessment responses before submitting to the server.
// Ensures all questions are answered with valid, non-duplicate options.

export function validateLifestyleAnswersClient(answers, questions) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    return "Please complete the lifestyle assessment before saving.";
  }

  const missingCount = questions.filter((question) => {
    const value = answers[question.id];

    if (question.type === "multi") {
      return !Array.isArray(value) || value.length === 0;
    }

    return typeof value !== "string" || !value.trim();
  }).length;

  if (missingCount > 0) {
    return `Please answer all ${questions.length} questions before saving (${missingCount} remaining).`;
  }

  for (const question of questions) {
    const value = answers[question.id];
    const allowedLabels = new Set(question.options.map((option) => option.label));

    if (question.type === "multi") {
      const maxSelections = question.maxSelections ?? 3;

      if (value.length > maxSelections) {
        return `"${question.id}" allows at most ${maxSelections} selections.`;
      }

      if (new Set(value).size !== value.length) {
        return `"${question.id}" contains duplicate selections.`;
      }

      if (value.some((label) => !allowedLabels.has(label))) {
        return `Please select valid options for "${question.id}".`;
      }
    } else if (!allowedLabels.has(value)) {
      return `Please select a valid option for "${question.id}".`;
    }
  }

  return "";
}
