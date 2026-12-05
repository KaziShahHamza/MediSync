// client/src/components/auth/GoogleAuthButton.jsx

// Renders a full-width, theme-matched Google sign-in/sign-up button backed by
// @react-oauth/google, exchanging the Google ID token at POST /api/auth/google.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";

import { useAuth } from "../../context/AuthContext";
import apiClient from "../../utils/apiClient";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() || "";

function GoogleMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

export default function GoogleAuthButton({
  mode = "signin",
  onError,
  disabled = false,
}) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  // Skip rendering when VITE_GOOGLE_CLIENT_ID is not configured.
  if (!GOOGLE_CLIENT_ID) {
    return null;
  }

  const label =
    mode === "signup" ? "Sign up with Google" : "Sign in with Google";

  async function handleSuccess(credentialResponse) {
    const credential = credentialResponse?.credential;

    if (!credential) {
      onError?.("Google did not return a valid credential.");
      return;
    }

    setSubmitting(true);
    onError?.("");

    try {
      const data = await apiClient("/api/auth/google", {
        method: "POST",
        body: { credential },
        skipUnauthorizedEvent: true,
      });

      login(data);
      navigate("/dashboard");
    } catch (err) {
      onError?.(err?.message || "Google sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700/80" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            or
          </span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700/80" />
        </div>

        <div
          className={`group relative w-full overflow-hidden rounded-xl ${
            disabled || submitting ? "pointer-events-none opacity-60" : ""
          }`}
        >
          {/* Styled full-width visual button matching MediSync auth UI */}
          <div
            aria-hidden="true"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition group-hover:border-slate-300 group-hover:bg-white group-hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-100 dark:group-hover:border-slate-600 dark:group-hover:bg-slate-800"
          >
            <GoogleMark />
            <span>{submitting ? "Connecting..." : label}</span>
          </div>

          {/* Real Google Identity Services button stretched transparently over the full width */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 [&_iframe]:!w-full [&>div]:!w-full [&>div]:scale-x-150 [&>div]:scale-y-125">
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={() => onError?.("Google sign-in was cancelled or failed.")}
              text={mode === "signup" ? "signup_with" : "signin_with"}
              shape="rectangular"
              size="large"
              width="400"
            />
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}
