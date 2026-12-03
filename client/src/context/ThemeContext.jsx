// client/src/context/ThemeContext.jsx

// Manages Light and Dark theme state with Light mode as the default.
// Syncs [data-theme] on the document root and persists preference in localStorage.
// Exposes useTheme for Navbar toggles, Settings controls, and Chart.js theming.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { flushSync } from "react-dom";

const THEME_STORAGE_KEY = "medisync-theme";

const ThemeContext = createContext(null);

// Reads the saved theme preference while defaulting safely to light mode.
function getInitialTheme() {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

// Applies the theme update cleanly using a GPU View Transition when supported.
// Temporarily suspends per-element CSS transitions so all surfaces switch in sync.
function applyThemeTransition(nextTheme, updateState) {
  if (typeof document === "undefined") {
    updateState(nextTheme);
    return;
  }

  const root = document.documentElement;
  const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  const commitTheme = () => {
    root.dataset.theme = nextTheme;
    flushSync(() => {
      updateState(nextTheme);
    });
  };

  root.classList.add("theme-switching");

  if (!prefersReducedMotion && typeof document.startViewTransition === "function") {
    const transition = document.startViewTransition(commitTheme);
    transition.finished.finally(() => {
      root.classList.remove("theme-switching");
    });
    return;
  }

  commitTheme();
  window.requestAnimationFrame(() => {
    root.classList.remove("theme-switching");
  });
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme);

  // Sync the active theme to the root element and persist to localStorage.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in private browsing or restricted contexts.
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme) => {
    const normalized = nextTheme === "dark" ? "dark" : "light";
    applyThemeTransition(normalized, setThemeState);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    applyThemeTransition(nextTheme, setThemeState);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
