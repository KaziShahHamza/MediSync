// server/data/demoSharedRecords.js

// Provides shared builders for demo health logs, prescriptions, reports,
// lifestyle assessments, and AI assistant conversations.

// Returns an ISO date string (YYYY-MM-DD) offset by daysAgo from today.
export function daysAgoDateString(daysAgo) {
  return new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
}

// Returns a Date object offset by daysAgo from today.
export function daysAgoDate(daysAgo) {
  return new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
}

// Builds 4 BP, 4 weight, and 12 diabetes logs (4 fasting, 4 random, 4 after_meal).
export function buildDemoHealthLogs({ baseSys = 124, baseDia = 80, baseWeight = 68, baseGlucose = 6.2 } = {}) {
  const bpLogs = [14, 10, 5, 1].map((d, i) => ({
    type: "bp",
    High: baseSys + (3 - i) * 3,
    Low: baseDia + (3 - i) * 2,
    recordedAt: daysAgoDateString(d),
  }));

  const weightLogs = [21, 14, 7, 1].map((d, i) => ({
    type: "weight",
    weight: Number((baseWeight + (3 - i) * 0.4).toFixed(1)),
    recordedAt: daysAgoDateString(d),
  }));

  const fastingLogs = [16, 11, 6, 1].map((d, i) => ({
    type: "diabetes",
    glucose: Number((baseGlucose + (3 - i) * 0.3).toFixed(1)),
    glucoseTiming: "fasting",
    recordedAt: daysAgoDateString(d),
  }));

  const randomLogs = [15, 10, 5, 2].map((d, i) => ({
    type: "diabetes",
    glucose: Number((baseGlucose + 1.8 + (3 - i) * 0.4).toFixed(1)),
    glucoseTiming: "random",
    recordedAt: daysAgoDateString(d),
  }));

  const afterMealLogs = [13, 8, 4, 1].map((d, i) => ({
    type: "diabetes",
    glucose: Number((baseGlucose + 2.3 + (3 - i) * 0.3).toFixed(1)),
    glucoseTiming: "postMeal",
    recordedAt: daysAgoDateString(d),
  }));

  return [...bpLogs, ...weightLogs, ...fastingLogs, ...randomLogs, ...afterMealLogs];
}

// Builds 2 prescriptions and 2 reports using the local /demo/ images.
export function buildDemoDocuments(personaName) {
  return {
    prescriptions: [
      {
        title: `${personaName} - Follow-up Consultation Prescription`,
        imageUrl: "/demo/prescription-1.jpeg",
        aiSummary: "Ongoing maintenance therapy reviewed; continue current dosage and monitor vitals weekly.",
        aiAnalyzedAt: daysAgoDate(10),
      },
      {
        title: `${personaName} - Specialist Review Prescription`,
        imageUrl: "/demo/prescription-1.jpeg",
        aiSummary: "Updated morning/night schedule with dietary and hydration guidance.",
        aiAnalyzedAt: daysAgoDate(3),
      },
    ],
    reports: [
      {
        title: `${personaName} - Complete Blood Count & Metabolic Panel`,
        imageUrl: "/demo/report-1.jpg",
        aiSummary: "Key metabolic markers within target range; continue routine follow-up.",
        aiAnalyzedAt: daysAgoDate(12),
      },
      {
        title: `${personaName} - Lipid Profile & HbA1c Report`,
        imageUrl: "/demo/report-1.jpg",
        aiSummary: "Lipid and glycemic trends show steady improvement over the last quarter.",
        aiAnalyzedAt: daysAgoDate(4),
      },
    ],
  };
}

// Builds 2 demo AI assistant conversations.
export function buildDemoAIChats(conditionLabel) {
  return [
    {
      title: `Managing ${conditionLabel}`,
      messages: [
        {
          role: "user",
          content: `What daily habits help me keep ${conditionLabel} stable alongside my current medications?`,
          createdAt: daysAgoDate(6),
        },
        {
          role: "assistant",
          content: `Consistent medication timing, balanced low-sodium meals, 30 minutes of light walking, and regular home tracking in MediSync help keep ${conditionLabel} well-managed. Always confirm any regimen changes with your doctor.`,
          createdAt: daysAgoDate(6),
        },
      ],
    },
    {
      title: "Medication Timing & Hydration",
      messages: [
        {
          role: "user",
          content: "Should I take my morning tablets before or after breakfast?",
          createdAt: daysAgoDate(2),
        },
        {
          role: "assistant",
          content: "Most daily maintenance tablets are best taken at the same time each morning—either with or right after breakfast to reduce stomach upset unless your prescription specifies an empty stomach.",
          createdAt: daysAgoDate(2),
        },
      ],
    },
  ];
}
