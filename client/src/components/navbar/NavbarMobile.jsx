// client/src/components/navbar/NavbarMobile.jsx

// Renders compact mobile header controls and the animated slide-over navigation drawer.
// Organizes routes into Health, Medical Records, Urgent Blood Network, and Account sections.

import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, m as Motion } from "motion/react";
import {
  Activity,
  Coffee,
  Droplets,
  FileBarChart,
  FileImage,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Pill,
  Settings,
  Sparkles,
  Stethoscope,
  Sun,
  UserRound,
  X,
} from "lucide-react";

import { useProfile } from "../../context/ProfileContext";
import { useTheme } from "../../context/ThemeContext";
import { EASE_STANDARD, MOTION_DURATION } from "../motion/motionTokens";
import ThemeToggle from "./ThemeToggle";

export default function NavbarMobile({
  user,
  username,
  mobileOpen,
  setMobileOpen,
  onLogout,
  headerOnly = false,
  drawerOnly = false,
}) {
  const { pathname } = useLocation();
  const { userInfo } = useProfile();
  const { isDark, toggleTheme } = useTheme();
  const profilePhotoUrl = userInfo?.profilePhotoUrl;
  const headerInitial = (username?.[0] || "U").toUpperCase();

  const handleNavigation = () => {
    setMobileOpen(false);
  };

  const navItem = (path, label, Icon, urgent = false) => {
    const active = pathname === path;

    return (
      <Link
        to={path}
        onClick={handleNavigation}
        className={`nav-link ${active ? "nav-link-active" : ""} ${
          urgent ? "nav-link-urgent" : ""
        }`}
      >
        <Icon size={18} strokeWidth={2} />
        <span>{label}</span>
      </Link>
    );
  };

  // Compact controls rendered inside the sticky mobile top bar.
  if (headerOnly) {
    return (
      <div className="flex items-center gap-2 lg:hidden">
        {user ? (
          <Link
            to="/profile"
            onClick={handleNavigation}
            className="inline-flex h-10 max-w-[140px] items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2.5 text-xs font-semibold text-[var(--color-heading)] transition hover:border-[var(--color-primary)]"
          >
            {profilePhotoUrl ? (
              <img
                src={profilePhotoUrl}
                alt={username || "Profile"}
                className="h-6 w-6 shrink-0 rounded-lg object-cover"
              />
            ) : (
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-xs font-bold text-[var(--color-primary)]">
                {headerInitial}
              </span>
            )}
            <span className="truncate">{username}</span>
          </Link>
        ) : (
          <>
            <ThemeToggle />
            <Link to="/login" className="btn-primary !h-10 !px-3.5 !text-xs">
              Login
            </Link>
          </>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          className="navbar-mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X size={20} strokeWidth={2} />
          ) : (
            <Menu size={20} strokeWidth={2} />
          )}
        </button>
      </div>
    );
  }

  // Animated right-side slide-over drawer.
  if (drawerOnly) {
    return (
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden">
            {/* Dimmed backdrop */}
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={handleNavigation}
              className="mobile-drawer-backdrop"
              aria-hidden="true"
            />

            {/* Slide-over drawer panel */}
            <Motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: MOTION_DURATION.base, ease: EASE_STANDARD }}
              className="mobile-drawer-panel"
            >
              {/* Drawer header with Theme Toggle swapped in */}
              <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <ThemeToggle />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--color-heading)]">
                      {isDark ? "Dark Mode" : "Light Mode"}
                    </p>
                    <p className="text-xs text-[var(--color-muted)]">
                      Appearance
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNavigation}
                  className="navbar-mobile-toggle !h-9 !w-9"
                  aria-label="Close navigation menu"
                >
                  <X size={18} strokeWidth={2} />
                </button>
              </div>

              {/* Scrollable route sections */}
              <nav className="flex-1 overflow-y-auto px-3 pb-6">
                {user && (
                  <>
                    <p className="mobile-drawer-section-label">Health & AI</p>
                    <div className="mobile-drawer-group">
                      <div className="navbar-mobile-list">
                        {navItem("/dashboard", "Dashboard", LayoutDashboard)}
                        {navItem("/health", "Health Charts", Activity)}
                        {navItem("/assistant", "AI Assistant", Sparkles)}
                        {navItem("/lifestyle", "Lifestyle Score", Coffee)}
                      </div>
                    </div>

                    <p className="mobile-drawer-section-label">Medical Records</p>
                    <div className="mobile-drawer-group">
                      <div className="navbar-mobile-list">
                        {navItem("/medicines", "My Medicines", Pill)}
                        {navItem("/doctors", "My Doctors", Stethoscope)}
                        {navItem("/prescriptions", "My Prescriptions", FileImage)}
                        {navItem("/reports", "My Reports", FileBarChart)}
                      </div>
                    </div>
                  </>
                )}

                <p className="mobile-drawer-section-label">Urgent Blood Network</p>
                <div className="mobile-drawer-group mobile-drawer-group-urgent">
                  <div className="navbar-mobile-list">
                    {navItem("/blood-search", "Search Blood Donors", Droplets, true)}
                    {navItem("/blood-request", "Post Blood Request", Droplets, true)}
                    {!user && navItem("/lifestyle", "Lifestyle Score", Coffee)}
                  </div>
                </div>

                <p className="mobile-drawer-section-label">
                  {user ? "Account & Appearance" : "Get Started"}
                </p>
                <div className="mobile-drawer-group">
                  <div className="navbar-mobile-list">
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="nav-link"
                    >
                      {isDark ? <Sun size={18} /> : <Moon size={18} />}
                      <span>{isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
                    </button>

                    {user ? (
                      <>
                        {navItem("/profile", "Profile", UserRound)}
                        {navItem("/settings", "Settings", Settings)}

                        <button
                          type="button"
                          onClick={onLogout}
                          className="nav-link navbar-mobile-logout mt-1"
                        >
                          <LogOut size={18} strokeWidth={2} />
                          <span>Logout</span>
                        </button>
                      </>
                    ) : (
                      <div className="mt-2 flex flex-col gap-2 px-1">
                        <Link
                          to="/login"
                          onClick={handleNavigation}
                          className="btn-secondary w-full"
                        >
                          Login
                        </Link>
                        <Link
                          to="/signup"
                          onClick={handleNavigation}
                          className="btn-primary w-full"
                        >
                          Create Account
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </nav>
            </Motion.aside>
          </div>
        )}
      </AnimatePresence>
    );
  }

  return null;
}
