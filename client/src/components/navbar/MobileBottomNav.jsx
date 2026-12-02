// client/src/components/navbar/MobileBottomNav.jsx

// Renders the fixed mobile bottom tab bar for authenticated users (Dashboard, Health, Medicines, AI, More).
// Keeps primary health workflows one tap away on small screens and opens the slide-over drawer via More.

import { Link, useLocation } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  LayoutGrid,
  Pill,
  Sparkles,
} from "lucide-react";

const PRIMARY_TABS = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/health", label: "Health", icon: HeartPulse },
  { path: "/medicines", label: "Medicines", icon: Pill },
  { path: "/assistant", label: "AI", icon: Sparkles },
];

const SECONDARY_ROUTES = new Set([
  "/doctors",
  "/prescriptions",
  "/reports",
  "/lifestyle",
  "/blood-search",
  "/blood-request",
  "/profile",
  "/settings",
]);

export default function MobileBottomNav({ mobileOpen, onOpenMore }) {
  const { pathname } = useLocation();
  const isMoreActive = mobileOpen || SECONDARY_ROUTES.has(pathname);

  return (
    <nav
      aria-label="Mobile primary navigation"
      className="mobile-bottom-nav lg:hidden"
    >
      <div className="mobile-bottom-nav-grid">
        {PRIMARY_TABS.map(({ path, label, icon: Icon }) => {
          const active = pathname === path;

          return (
            <Link
              key={path}
              to={path}
              className={`mobile-bottom-tab ${active ? "mobile-bottom-tab-active" : ""}`}
            >
              <span className="mobile-bottom-tab-indicator" aria-hidden="true" />
              <Icon size={20} strokeWidth={active ? 2.25 : 1.9} />
              <span className="mobile-bottom-tab-label">{label}</span>
            </Link>
          );
        })}

        {/* Opens the slide-over drawer for secondary pages and account actions */}
        <button
          type="button"
          onClick={onOpenMore}
          aria-expanded={mobileOpen}
          aria-label="Open more navigation"
          className={`mobile-bottom-tab ${isMoreActive ? "mobile-bottom-tab-active" : ""}`}
        >
          <span className="mobile-bottom-tab-indicator" aria-hidden="true" />
          <LayoutGrid size={20} strokeWidth={isMoreActive ? 2.25 : 1.9} />
          <span className="mobile-bottom-tab-label">More</span>
        </button>
      </div>
    </nav>
  );
}
