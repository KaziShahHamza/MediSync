// client/src/components/navbar/NavbarDesktop.jsx

// Renders authenticated and public desktop navigation links and dropdown menus.
// Groups routes into Blood, Health Overview, Medical Records, and Account menus.
// Includes the Light/Dark theme toggle aligned with the Royal Blue / Warm Coral palette.

import { Link, useLocation } from "react-router-dom";
import {
  Activity,
  ChevronDown,
  Coffee,
  Droplets,
  FileBarChart,
  FileImage,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Pill,
  Settings,
  Sparkles,
  Stethoscope,
  UserRound,
} from "lucide-react";

import { NavbarDropdown } from "./Navbar";
import ThemeToggle from "./ThemeToggle";
import { useProfile } from "../../context/ProfileContext";

export default function NavbarDesktop({
  user,
  username,
  onNavigation,
  onLogout,
}) {
  const { pathname } = useLocation();

  const isActive = (path) => pathname === path;

  const isBloodActive =
    pathname === "/blood-search" || pathname === "/blood-request";

  const isHealthActive =
    pathname === "/health" ||
    pathname === "/lifestyle" ||
    pathname === "/assistant";

  const isDocumentsActive =
    pathname === "/prescriptions" ||
    pathname === "/reports" ||
    pathname === "/medicines" ||
    pathname === "/doctors";

  const isAccountActive = pathname === "/profile" || pathname === "/settings";

  const { userInfo } = useProfile();
  const profilePhotoUrl = userInfo?.profilePhotoUrl;
  const userInitial = (username?.[0] || "U").toUpperCase();

  return (
    <div className="hidden items-center gap-1.5 lg:flex">
      {/* Urgent blood network dropdown */}
      <NavbarDropdown>
        <button
          type="button"
          className={`nav-link nav-link-urgent ${isBloodActive ? "nav-link-active" : ""}`}
        >
          <Droplets size={18} strokeWidth={2} />
          <span>Need Blood?</span>
          <ChevronDown size={15} strokeWidth={2} />
        </button>

        <div className="navbar-dropdown">
          <Link
            to="/blood-search"
            onClick={onNavigation}
            className={`navbar-dropdown-item ${
              isActive("/blood-search") ? "navbar-dropdown-item-active" : ""
            }`}
          >
            <Activity size={17} />
            <span>Search Blood Donors</span>
          </Link>

          <Link
            to="/blood-request"
            onClick={onNavigation}
            className={`navbar-dropdown-item ${
              isActive("/blood-request") ? "navbar-dropdown-item-active" : ""
            }`}
          >
            <Droplets size={17} className="text-rose-500 dark:text-rose-400" />
            <span>Post Blood Request</span>
          </Link>
        </div>
      </NavbarDropdown>

      {!user ? (
        <div className="flex items-center gap-2">
          <Link
            to="/lifestyle"
            onClick={onNavigation}
            className={`nav-link ${isActive("/lifestyle") ? "nav-link-active" : ""}`}
          >
            <Coffee size={18} strokeWidth={2} />
            <span>Lifestyle Score</span>
          </Link>

          <Link
            to="/login"
            className={`nav-link ${isActive("/login") ? "nav-link-active" : ""}`}
          >
            Login
          </Link>

          <Link to="/signup" className="btn-primary !h-10 !px-4">
            Create Account
          </Link>

          <ThemeToggle className="ml-1" />
        </div>
      ) : (
        <>
          <Link
            to="/dashboard"
            onClick={onNavigation}
            className={`nav-link ${isActive("/dashboard") ? "nav-link-active" : ""}`}
          >
            <LayoutDashboard size={18} strokeWidth={2} />
            <span>Dashboard</span>
          </Link>

          {/* Health overview dropdown */}
          <NavbarDropdown>
            <button
              type="button"
              className={`nav-link ${isHealthActive ? "nav-link-active" : ""}`}
            >
              <HeartPulse size={18} strokeWidth={2} />
              <span>Health Overview</span>
              <ChevronDown size={15} strokeWidth={2} />
            </button>

            <div className="navbar-dropdown">
              <Link
                to="/health"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/health") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <Activity size={17} />
                <span>Health Charts</span>
              </Link>

              <Link
                to="/assistant"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/assistant") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <Sparkles size={17} />
                <span>AI Assistant</span>
              </Link>

              <Link
                to="/lifestyle"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/lifestyle") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <Coffee size={17} />
                <span>My Lifestyle</span>
              </Link>
            </div>
          </NavbarDropdown>

          {/* Medical records dropdown */}
          <NavbarDropdown>
            <button
              type="button"
              className={`nav-link ${isDocumentsActive ? "nav-link-active" : ""}`}
            >
              <FileImage size={18} strokeWidth={2} />
              <span>Medical Records</span>
              <ChevronDown size={15} strokeWidth={2} />
            </button>

            <div className="navbar-dropdown">
              <Link
                to="/medicines"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/medicines") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <Pill size={17} />
                <span>My Medicines</span>
              </Link>

              <Link
                to="/doctors"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/doctors") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <Stethoscope size={17} />
                <span>My Doctors</span>
              </Link>

              <Link
                to="/prescriptions"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/prescriptions") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <FileImage size={17} />
                <span>My Prescriptions</span>
              </Link>

              <Link
                to="/reports"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/reports") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <FileBarChart size={17} />
                <span>My Reports</span>
              </Link>
            </div>
          </NavbarDropdown>

          <ThemeToggle className="ml-1" />

          {/* Account dropdown */}
          <NavbarDropdown className="ml-1">
            <button
              type="button"
              className={`navbar-account ${isAccountActive ? "navbar-account-active" : ""}`}
            >
              {profilePhotoUrl ? (
                <img
                  src={profilePhotoUrl}
                  alt={username || "Profile"}
                  className="h-6 w-6 rounded-lg object-cover"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-xs font-bold text-[var(--color-primary)]">
                  {userInitial}
                </span>
              )}
              <span className="max-w-[120px] truncate">{username}</span>
              <ChevronDown size={15} strokeWidth={2} />
            </button>

            <div className="navbar-dropdown navbar-dropdown-account">
              <Link
                to="/profile"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/profile") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <UserRound size={17} />
                <span>Profile</span>
              </Link>

              <Link
                to="/settings"
                onClick={onNavigation}
                className={`navbar-dropdown-item ${
                  isActive("/settings") ? "navbar-dropdown-item-active" : ""
                }`}
              >
                <Settings size={17} />
                <span>Settings</span>
              </Link>

              <div className="navbar-dropdown-divider" />

              <button
                type="button"
                onClick={onLogout}
                className="navbar-dropdown-item navbar-dropdown-danger"
              >
                <LogOut size={17} />
                <span>Logout</span>
              </button>
            </div>
          </NavbarDropdown>
        </>
      )}
    </div>
  );
}
