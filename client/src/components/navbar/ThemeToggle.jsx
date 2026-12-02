// client/src/components/navbar/ThemeToggle.jsx

// Renders an accessible Light/Dark theme toggle button for desktop and mobile headers.
// Connects directly to ThemeContext and animates the Sun/Moon icon transition subtly.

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
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all duration-150 hover:border-sky-300 hover:bg-sky-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:bg-slate-700 dark:hover:text-sky-400 cursor-pointer ${className}`}
    >
      {isDark ? (
        <Sun size={18} strokeWidth={2} className="transition-transform duration-200" />
      ) : (
        <Moon size={18} strokeWidth={2} className="transition-transform duration-200" />
      )}
    </button>
  );
}
