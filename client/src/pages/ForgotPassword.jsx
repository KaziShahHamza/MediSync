// client/src/pages/ForgotPassword.jsx

// Renders the two-step email OTP password reset flow.
// Requests a 6-digit code via email, then verifies the OTP to set a new password.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import apiClient from "../utils/apiClient";
import {
  validateForgotPasswordForm,
  validateResetPasswordForm,
} from "../utils/auth/authValidation";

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
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {info && (
        <div className="mb-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-700">
          {info}
        </div>
      )}

      {step === "request" && (
        <form onSubmit={handleRequestOtp} className="space-y-5">
          <div>
            <input
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Account Email"
              className="input"
              autoComplete="email"
              required
            />
            {fieldErrors.email && (
              <p className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 disabled:opacity-60"
          >
            {loading ? "Sending code..." : "Send 6-Digit Code"}
          </button>

          <p className="text-center text-sm text-slate-600">
            Remembered your password?
            <Link
              to="/login"
              className="ml-1 font-medium text-sky-600 hover:underline"
            >
              Back to Login
            </Link>
          </p>
        </form>
      )}

      {step === "verify" && (
        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <input
              name="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="6-Digit Reset Code"
              className="input tracking-widest"
              autoComplete="one-time-code"
              required
            />
            {fieldErrors.otp && (
              <p className="mt-1 text-sm text-red-600">{fieldErrors.otp}</p>
            )}
          </div>

          <div>
            <input
              name="newPassword"
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              placeholder="New Password (min 8 characters)"
              className="input"
              autoComplete="new-password"
              required
            />
            {fieldErrors.newPassword && (
              <p className="mt-1 text-sm text-red-600">
                {fieldErrors.newPassword}
              </p>
            )}
          </div>

          <div>
            <input
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirm New Password"
              className="input"
              autoComplete="new-password"
              required
            />
            {fieldErrors.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 disabled:opacity-60"
          >
            {loading ? "Resetting password..." : "Reset Password"}
          </button>

          <div className="flex items-center justify-between text-sm text-slate-600">
            <button
              type="button"
              onClick={() => {
                setStep("request");
                setError("");
                setFieldErrors({});
              }}
              className="font-medium text-sky-600 hover:underline"
            >
              Change email / Resend
            </button>

            <Link
              to="/login"
              className="font-medium text-sky-600 hover:underline"
            >
              Back to Login
            </Link>
          </div>
        </form>
      )}

      {step === "done" && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="btn-primary w-full py-3"
          >
            Continue to Login
          </button>
        </div>
      )}
    </AuthLayout>
  );
}
