// client/src/components/auth/DemoModeBanner.jsx

// Displays session status banners for read-only demo and 2-hour guest accounts.
// Provides a direct link to create a permanent MediSync account.

import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function formatExpiryTime(isoDate) {
  if (!isoDate) {
    return "in 2 hours";
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "in 2 hours";
  }

  return `at ${parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}

export default function DemoModeBanner() {
  const { user, logout } = useAuth();

  if (user?.role === "demo") {
    return (
      <div
        role="status"
        className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900 sm:text-sm"
      >
        <span>
          Viewing <strong>{user.name}</strong> in{" "}
          <strong>Read-Only Demo Mode</strong> — saving, editing, and deleting
          are disabled.
        </span>{" "}
        <Link
          to="/signup"
          onClick={() => logout()}
          className="font-semibold text-sky-700 underline hover:text-sky-800"
        >
          Create a free account
        </Link>
      </div>
    );
  }

  if (user?.role === "guest") {
    return (
      <div
        role="status"
        className="border-b border-sky-200 bg-sky-50 px-4 py-2 text-center text-xs text-sky-900 sm:text-sm"
      >
        <span>
          <strong>2-Hour Writable Guest Session</strong> — trial data
          auto-deletes {formatExpiryTime(user.guestExpiresAt)} (includes 3 AI
          requests &amp; 2 image uploads).
        </span>{" "}
        <Link
          to="/signup"
          onClick={() => logout()}
          className="font-semibold text-sky-700 underline hover:text-sky-800"
        >
          Sign up to keep your data
        </Link>
      </div>
    );
  }

  return null;
}
