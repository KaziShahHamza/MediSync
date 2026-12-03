// client/src/components/navbar/ThemeToggle.jsx

// Renders an accessible Light/Dark theme toggle button for desktop and mobile headers.
// Connects directly to ThemeContext and animates the Sun/Moon icon transition subtly.

import { AnimatePresence, m as Motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all duration-150 hover:border-sky-300 hover:bg-sky-50 hover:text-blue-600 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:bg-slate-700 dark:hover:text-sky-400 cursor-pointer ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <Motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Sun size={18} strokeWidth={2} />
          ) : (
            <Moon size={18} strokeWidth={2} />
          )}
        </Motion.span>
      </AnimatePresence>
    </button>
  );
}
