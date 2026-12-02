// client/src/utils/formatDateTime.js

// Formats dates and times into human-readable ordinal strings and 12-hour AM/PM clocks.
// Used across Dashboard summary, vitals, and lifestyle cards for consistent readability.

function getOrdinalSuffix(day) {
  if (day >= 11 && day <= 13) {
    return "th";
  }

  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

// Formats a Date or ISO string as "Thursday, 15th March" (or short "Thu, 15th Mar").
export function formatOrdinalDate(input, { short = false } = {}) {
  if (!input) {
    return "";
  }

  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const weekday = date.toLocaleDateString("en-US", {
    weekday: short ? "short" : "long",
  });
  const month = date.toLocaleDateString("en-US", {
    month: short ? "short" : "long",
  });
  const day = date.getDate();

  return `${weekday}, ${day}${getOrdinalSuffix(day)} ${month}`;
}

// Formats a Date or ISO string as 12-hour time like "10:20 PM".
export function formatTime12h(input) {
  if (!input) {
    return "";
  }

  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

// Combines ordinal date and 12-hour time as "Thursday, 15th March · 10:20 PM".
export function formatDateAndTime(input, options = {}) {
  const datePart = formatOrdinalDate(input, options);
  const timePart = formatTime12h(input);

  if (!datePart) {
    return timePart;
  }

  return timePart ? `${datePart} · ${timePart}` : datePart;
}
