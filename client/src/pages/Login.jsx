// client/src/pages/Login.jsx

// Renders the user login form.
// Authenticates the user and redirects to the dashboard after success.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import GoogleAuthButton from "../components/auth/GoogleAuthButton";
import DemoPersonaPicker from "../components/auth/DemoPersonaPicker";
import apiClient from "../utils/apiClient";
import { validateLoginForm } from "../utils/auth/authValidation";

// Provides username/email and password authentication.
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // Submits credentials to the authentication endpoint.
  async function submit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    // Validate and normalize credentials before contacting the API.
    const validation = validateLoginForm({
      identifier: form.identifier.value,
      password: form.password.value,
    });

    if (Object.keys(validation.errors).length > 0) {
      setFieldErrors(validation.errors);
      setError("");
      return;
    }

    setLoading(true);
    setError("");
    setFieldErrors({});

    // Submit the normalized credentials to the login endpoint.
    try {
      const data = await apiClient("/api/auth/login", {
        method: "POST",
        body: validation.values,
        skipUnauthorizedEvent: true,
      });

      login(data);
      navigate("/dashboard");
    } catch (err) {
      const nextFieldErrors = Object.fromEntries(
        (err?.errors || []).map(({ field, message }) => [field, message]),
      );

      if (Object.keys(nextFieldErrors).length > 0) {
        setFieldErrors(nextFieldErrors);
      }

      setError(err?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to access your health dashboard."
    >
      {/* Login form and authentication feedback. */}
      <form onSubmit={submit} className="space-y-5">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <input
          name="identifier"
          type="text"
          placeholder="Username or Email"
          className="input"
          autoComplete="username"
          required
        />
        {fieldErrors.identifier && (
          <p className="text-sm text-red-600">{fieldErrors.identifier}</p>
        )}

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="input"
          autoComplete="current-password"
          required
        />
        {fieldErrors.password && (
          <p className="text-sm text-red-600">{fieldErrors.password}</p>
        )}

        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-sky-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <GoogleAuthButton
          mode="signin"
          disabled={loading}
          onError={setError}
        />

        <p className="text-center text-sm text-slate-600">
          Don't have an account?
          <Link
            to="/signup"
            className="ml-1 font-medium text-sky-600 hover:underline"
          >
            Create account
          </Link>
        </p>
      </form>

      <DemoPersonaPicker disabled={loading} onError={setError} />
    </AuthLayout>
  );
}
