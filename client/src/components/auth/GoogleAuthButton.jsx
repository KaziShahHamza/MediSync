// client/src/components/auth/GoogleAuthButton.jsx

// Renders the Google Identity Services sign-in button using @react-oauth/google.
// Exchanges the verified Google ID token at POST /api/auth/google for a session.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";

import { useAuth } from "../../context/AuthContext";
import apiClient from "../../utils/apiClient";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() || "";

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
        <div className="relative flex items-center justify-center">
          <div className="w-full border-t border-slate-200" />
          <span className="bg-white px-3 text-xs font-medium uppercase tracking-wide text-slate-400">
            or
          </span>
          <div className="w-full border-t border-slate-200" />
        </div>

        <div
          className={
            disabled || submitting
              ? "pointer-events-none flex justify-center opacity-60"
              : "flex justify-center"
          }
        >
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => onError?.("Google sign-in was cancelled or failed.")}
            text={mode === "signup" ? "signup_with" : "signin_with"}
            shape="rectangular"
            size="large"
            width="320"
          />
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}
