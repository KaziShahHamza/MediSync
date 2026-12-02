// client/src/components/auth/DemoModeBanner.jsx

// Displays a concise read-only notice banner when browsing a demo persona.
// Lets visitors quickly jump to Signup to create their own writable account.

import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

export default function DemoModeBanner() {
  const { user, logout } = useAuth();

  if (user?.role !== "demo") {
    return null;
  }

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
