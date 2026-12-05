// client/src/components/navbar/Navbar.jsx

// Provides shared navbar utilities, authentication protection, branding, and layout.
// Coordinates desktop navigation, mobile header/drawer, and authenticated bottom tab bar.

import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, Navigate } from "react-router-dom";

import logoIcon from "../../../assets/icon_3.png";
import { useAuth } from "../../context/AuthContext";

import NavbarDesktop from "./NavbarDesktop";
import NavbarMobile from "./NavbarMobile";
import MobileBottomNav from "./MobileBottomNav";

// Resets the page scroll position whenever the route changes.
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Restricts protected content to authenticated users after session revalidation.
export function ProtectedRoute({ children }) {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return null;
  }

  return user ? children : <Navigate to="/login" replace />;
}

// Provides the shared wrapper used by desktop navbar dropdown menus.
// Auto-closes the menu when a dropdown item is clicked or Escape is pressed.
export function NavbarDropdown({ children, className = "" }) {
  const [forceClosed, setForceClosed] = useState(false);

  const handleClick = (event) => {
    // Close immediately when clicking a link or action inside the dropdown panel.
    if (event.target.closest(".navbar-dropdown a, .navbar-dropdown button")) {
      setForceClosed(true);
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setForceClosed(true);
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  };

  return (
    <div
      className={`navbar-dropdown-wrapper ${forceClosed ? "navbar-dropdown-closed" : ""} ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseLeave={() => setForceClosed(false)}
      onFocus={() => setForceClosed(false)}
    >
      {children}
    </div>
  );
}

// Renders the application branding and home navigation link.
export function NavbarLogo({ onNavigation }) {
  return (
    <Link
      to="/"
      onClick={onNavigation}
      className="flex shrink-0 items-center gap-2.5 group"
    >
      <img
        src={logoIcon}
        alt="MediSync"
        className="h-10 w-10 rounded-xl object-cover ring-1 ring-sky-200 transition-transform duration-150 group-hover:scale-[1.03] dark:ring-slate-700 sm:h-11 sm:w-11"
      />

      <div className="hidden sm:block">
        <span className="block text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
          MediSync
        </span>
        <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Personal Health Platform
        </span>
      </div>

      <span className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:hidden">
        MediSync
      </span>
    </Link>
  );
}

// Coordinates authentication state and responsive navbar behavior.
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Tracks whether the mobile slide-over drawer is open.
  const [mobileOpen, setMobileOpen] = useState(false);

  // Resolves a safe display name for the authenticated user.
  const username = user?.username || user?.name || "User";

  // Closes the mobile drawer on Escape and locks body scroll while open.
  useEffect(() => {
    if (!mobileOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  // Closes the mobile drawer after route changes.
  const handleNavigation = () => {
    setMobileOpen(false);
  };

  // Clears the session and redirects the user to the home page.
  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate("/");
  };

  return (
    <>
      <header className="site-header">
        {/* Main sticky navigation row (full-width so branding aligns with sidebars) */}
        <div className="flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-6">
          <NavbarLogo onNavigation={handleNavigation} />

          {/* Desktop navigation */}
          <NavbarDesktop
            user={user}
            username={username}
            onNavigation={handleNavigation}
            onLogout={handleLogout}
          />

          {/* Mobile top header controls */}
          <NavbarMobile
            user={user}
            username={username}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
            onLogout={handleLogout}
            headerOnly
          />
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <NavbarMobile
        user={user}
        username={username}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        onLogout={handleLogout}
        drawerOnly
      />

      {/* Authenticated mobile bottom tab bar */}
      {user && (
        <MobileBottomNav
          mobileOpen={mobileOpen}
          onOpenMore={() => setMobileOpen((value) => !value)}
        />
      )}
    </>
  );
}
