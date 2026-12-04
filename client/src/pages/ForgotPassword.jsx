// client/src/pages/ForgotPassword.jsx

// Renders the two-step email OTP password reset flow with step progress indicators.
// Requests a 6-digit code via email, then verifies the OTP to set a new password.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, m as Motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import { EASE_STANDARD, MOTION_DURATION } from "../components/motion/motionTokens";
import apiClient from "../utils/apiClient";
import {
  validateForgotPasswordForm,
  validateResetPasswordForm,
} from "../utils/auth/authValidation";

const STEPS = [
  { key: "request", label: "1. Email" },
  { key: "verify", label: "2. Verify OTP" },
  { key: "done", label: "3. Done" },
];

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState("request");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  async function handleRequestOtp(event) {
    event.preventDefault();
    setError("");
    setInfo("");

    const validation = validateForgotPasswordForm({ email });

    if (Object.keys(validation.errors).length > 0) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setLoading(true);

    try {
      const data = await apiClient("/api/auth/forgot-password", {
        method: "POST",
        body: { email: validation.values.email },
        skipUnauthorizedEvent: true,
      });

      setEmail(validation.values.email);
      setInfo(
        data?.message ||
          "If an account with that email exists, a 6-digit reset code has been sent.",
      );
      setStep("verify");
    } catch (err) {
      setError(err?.message || "Failed to send reset code.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(event) {
    event.preventDefault();
    setError("");

    const validation = validateResetPasswordForm({
      email,
      otp,
      newPassword,
      confirmPassword,
    });

    if (Object.keys(validation.errors).length > 0) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setLoading(true);

    try {
      const data = await apiClient("/api/auth/reset-password", {
        method: "POST",
        body: {
          email: validation.values.email,
          otp: validation.values.otp,
          newPassword: validation.values.newPassword,
        },
        skipUnauthorizedEvent: true,
      });

      setInfo(data?.message || "Password reset successfully.");
      setStep("done");
    } catch (err) {
      const nextFieldErrors = Object.fromEntries(
        (err?.errors || []).map(({ field, message }) => [field, message]),
      );

      if (Object.keys(nextFieldErrors).length > 0) {
        setFieldErrors(nextFieldErrors);
      }

      setError(err?.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  }

  const activeStepIndex = STEPS.findIndex((item) => item.key === step);

  return (
    <AuthLayout
      title="Reset Password"
      subtitle={
        step === "request"
          ? "Enter your account email to receive a 6-digit reset code."
          : step === "verify"
            ? "Enter the 6-digit code sent to your email and choose a new password."
            : "Your password has been updated."
      }
    >
      {/* Compact step progress strip */}
      <div className="mb-6 grid grid-cols-3 gap-2">
        {STEPS.map((item, index) => {
          const completed = index < activeStepIndex;
          const active = index === activeStepIndex;

          return (
            <div
              key={item.key}
              className={`rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition-all duration-150 ${
                active
                  ? "border-transparent text-white shadow-sm shadow-blue-600/20"
                  : completed
                    ? "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300"
                    : "border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-500"
              }`}
              style={
                active ? { backgroundImage: "var(--gradient-brand)" } : undefined
              }
            >
              {item.label}
            </div>
          );
        })}
      </div>

      {error && <div className="alert alert-danger mb-4">{error}</div>}

      {info && (
        <div className="mb-4 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200">
          {info}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <Motion.div
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: MOTION_DURATION.fast, ease: EASE_STANDARD }}
        >
          {step === "request" && (
        <form onSubmit={handleRequestOtp} className="space-y-4">
          <div>
            <label htmlFor="forgot-email" className="mb-1.5 block">
              Account Email
            </label>
            <input
              id="forgot-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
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

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-60"
          >
            {loading ? "Sending code..." : "Send 6-Digit Code"}
          </button>

          <p className="pt-1 text-center text-sm text-slate-600 dark:text-slate-400">
            Remembered your password?
            <Link
              to="/login"
              className="ml-1 font-semibold text-blue-600 hover:underline dark:text-sky-400"
            >
              Back to Login
            </Link>
          </p>
        </form>
      )}

      {step === "verify" && (
        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <label htmlFor="reset-otp" className="mb-1.5 block">
              6-Digit Reset Code
            </label>
            <input
              id="reset-otp"
              name="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              className="input text-center font-mono text-lg tracking-[0.35em]"
              autoComplete="one-time-code"
              required
            />
            {fieldErrors.otp && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {fieldErrors.otp}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reset-new-password" className="mb-1.5 block">
              New Password
            </label>
            <input
              id="reset-new-password"
              name="newPassword"
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              placeholder="Minimum 8 characters"
              className="input"
              autoComplete="new-password"
              required
            />
            {fieldErrors.newPassword && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {fieldErrors.newPassword}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reset-confirm-password" className="mb-1.5 block">
              Confirm New Password
            </label>
            <input
              id="reset-confirm-password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Re-enter new password"
              className="input"
              autoComplete="new-password"
              required
            />
            {fieldErrors.confirmPassword && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-60"
          >
            {loading ? "Resetting password..." : "Reset Password"}
          </button>

          <div className="flex items-center justify-between pt-1 text-sm">
            <button
              type="button"
              onClick={() => {
                setStep("request");
                setError("");
                setFieldErrors({});
              }}
              className="cursor-pointer font-semibold text-blue-600 hover:underline dark:text-sky-400"
            >
              Change email / Resend
            </button>

            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:underline dark:text-sky-400"
            >
              Back to Login
            </Link>
          </div>
        </form>
      )}

      {step === "done" && (
        <div className="space-y-5 py-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <CheckCircle2 size={30} />
          </div>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="btn-primary w-full"
          >
            Continue to Login
          </button>
        </div>
      )}
        </Motion.div>
      </AnimatePresence>
    </AuthLayout>
  );
}
