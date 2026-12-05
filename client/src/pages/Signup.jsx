// client/src/pages/Signup.jsx

// Renders the account registration form with Google OAuth option.
// Creates a user account and redirects to the dashboard after success.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import GoogleAuthButton from "../components/auth/GoogleAuthButton";
import apiClient from "../utils/apiClient";
import { validateSignupForm } from "../utils/auth/authValidation";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [pendingEmail, setPendingEmail] = useState("");
  const [otp, setOtp] = useState("");

  async function submit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    const validation = validateSignupForm({
      name: form.name.value,
      username: form.username.value,
      email: form.email.value,
      password: form.password.value,
    });

    if (Object.keys(validation.errors).length > 0) {
      setFieldErrors(validation.errors);
      setError("");
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");
    setFieldErrors({});

    try {
      const data = await apiClient("/api/auth/signup", {
        method: "POST",
        body: validation.values,
        skipUnauthorizedEvent: true,
      });

      if (data?.requiresVerification) {
        setPendingEmail(data.email || validation.values.email);
        setNotice(
          data.message ||
            "A 6-digit verification code has been sent to your email.",
        );
        return;
      }

      login(data);
      navigate("/dashboard");
    } catch (err) {
      const nextFieldErrors = Object.fromEntries(
        (err?.errors || []).map(({ field, message }) => [field, message]),
      );

      if (Object.keys(nextFieldErrors).length > 0) {
        setFieldErrors(nextFieldErrors);
      }

      setError(err?.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(event) {
    event.preventDefault();

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");

    try {
      const data = await apiClient("/api/auth/verify-email", {
        method: "POST",
        body: { email: pendingEmail, otp: otp.trim() },
        skipUnauthorizedEvent: true,
      });

      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err?.message || "Invalid or expired verification code.");
    } finally {
      setLoading(false);
    }
  }

  async function resendOtp() {
    setResending(true);
    setError("");
    setNotice("");

    try {
      const data = await apiClient("/api/auth/resend-verification-otp", {
        method: "POST",
        body: { email: pendingEmail },
        skipUnauthorizedEvent: true,
      });

      setNotice(
        data?.message || "A new 6-digit verification code has been sent.",
      );
    } catch (err) {
      setError(err?.message || "Failed to resend verification code.");
    } finally {
      setResending(false);
    }
  }

  if (pendingEmail) {
    return (
      <AuthLayout
        title="Verify Your Email"
        subtitle={`Enter the 6-digit code sent to ${pendingEmail}.`}
      >
        <form onSubmit={verifyOtp} className="space-y-4">
          {error && <div className="alert alert-danger">{error}</div>}
          {notice && <div className="alert alert-success">{notice}</div>}

          <div>
            <label htmlFor="signup-otp" className="mb-1.5 block">
              6-Digit Verification Code
            </label>
            <input
              id="signup-otp"
              name="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="123456"
              className="input text-center text-lg tracking-[0.4em]"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 text-base"
          >
            {loading ? "Verifying..." : "Verify & Continue"}
            {!loading && <ArrowRight size={17} />}
          </button>

          <div className="flex items-center justify-between pt-2 text-sm">
            <button
              type="button"
              onClick={resendOtp}
              disabled={resending}
              className="font-semibold text-blue-600 hover:underline disabled:opacity-50 dark:text-sky-400"
            >
              {resending ? "Sending..." : "Resend code"}
            </button>

            <button
              type="button"
              onClick={() => {
                setPendingEmail("");
                setOtp("");
                setError("");
                setNotice("");
              }}
              className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Back to signup
            </button>
          </div>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start managing your health with MediSync."
    >
      <form onSubmit={submit} className="space-y-4">
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-name" className="mb-1.5 block">
              Full Name
            </label>
            <input
              id="signup-name"
              name="name"
              placeholder="Your full name"
              className="input"
              autoComplete="name"
              required
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="signup-username" className="mb-1.5 block">
              Username
            </label>
            <input
              id="signup-username"
              name="username"
              type="text"
              placeholder="Choose a username"
              className="input"
              autoComplete="username"
              required
            />
            {fieldErrors.username && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {fieldErrors.username}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="mb-1.5 block">
            Email Address
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="input"
            autoComplete="email"
            required
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="signup-password" className="mb-1.5 block">
            Password
          </label>
          <input
            id="signup-password"
            name="password"
            type="password"
            placeholder="Minimum 8 characters"
            className="input"
            autoComplete="new-password"
            minLength={8}
            required
          />
          {fieldErrors.password && (
            <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary mt-2 w-full disabled:opacity-60"
        >
          <span>{loading ? "Creating account..." : "Create Account"}</span>
          {!loading && <ArrowRight size={16} />}
        </button>

        <GoogleAuthButton
          mode="signup"
          disabled={loading}
          onError={setError}
        />

        <p className="pt-1 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?
          <Link
            to="/login"
            className="ml-1 font-semibold text-blue-600 hover:underline dark:text-sky-400"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
