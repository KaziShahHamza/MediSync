// client/src/data/dashboard/dailyHealthTips.js

// Provides 31 universal, 5-10 word daily wellness habits for all ages.
// Deterministically rotates one fresh tip each calendar day using monochrome symbols.

export const DAILY_HEALTH_TIPS = [
  { symbol: "☀︎", text: "Drink a glass of water right after waking up." },
  { symbol: "✦", text: "Take a ten-minute walk after your main meal." },
  { symbol: "◎", text: "Rest your eyes every twenty minutes away from screens." },
  { symbol: "♡", text: "Take five slow, deep breaths when feeling rushed." },
  { symbol: "☾", text: "Dim bright screens thirty minutes before going to sleep." },
  { symbol: "❖", text: "Stretch your neck, shoulders, and back once every hour." },
  { symbol: "✦", text: "Add one colorful fruit or vegetable to your plate." },
  { symbol: "☀︎", text: "Step outside for ten minutes of natural morning sunlight." },
  { symbol: "◎", text: "Stand up and move briefly after long sitting periods." },
  { symbol: "♡", text: "Eat slowly and pause before going for second helpings." },
  { symbol: "☾", text: "Keep a consistent bedtime to wake up more refreshed." },
  { symbol: "❖", text: "Wash your hands thoroughly before every meal and snack." },
  { symbol: "✦", text: "Choose plain water over sugary drinks throughout the day." },
  { symbol: "☀︎", text: "Check your posture—relax your shoulders and lift your chin." },
  { symbol: "◎", text: "Take the stairs for a quick, natural energy boost." },
  { symbol: "♡", text: "Share a kind conversation with someone you care about." },
  { symbol: "☾", text: "Keep your bedroom cool, quiet, and dark at night." },
  { symbol: "❖", text: "Keep a reusable water bottle within easy arm's reach." },
  { symbol: "✦", text: "Take your scheduled medicines consistently at the same time." },
  { symbol: "☀︎", text: "Start your morning with two minutes of gentle stretching." },
  { symbol: "◎", text: "Avoid heavy caffeine late in the afternoon or evening." },
  { symbol: "♡", text: "Smile often—even a small smile helps ease daily tension." },
  { symbol: "☾", text: "Write down tomorrow's top task to clear your mind." },
  { symbol: "❖", text: "Include a handful of nuts or seeds for energy." },
  { symbol: "✦", text: "Listen to your body and rest when truly tired." },
  { symbol: "☀︎", text: "Open a window briefly to let fresh air circulate." },
  { symbol: "◎", text: "Swap one processed snack for fresh fruit or yogurt." },
  { symbol: "♡", text: "Take a quiet minute today just to be grateful." },
  { symbol: "☾", text: "Finish dinner at least two hours before lying down." },
  { symbol: "❖", text: "Brush and floss gently every night before going to sleep." },
  { symbol: "✦", text: "Small daily habits build stronger health over every season." },
];

// Returns a deterministic daily tip based on the local calendar day of year.
export function getDailyHealthTip(date = new Date()) {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diffMs = date - startOfYear;
  const dayOfYear = Math.floor(diffMs / 86_400_000);
  return DAILY_HEALTH_TIPS[dayOfYear % DAILY_HEALTH_TIPS.length];
}
