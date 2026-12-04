// client/src/pages/Login.jsx

// Renders the user login form with Google OAuth and Demo/Guest quick-access.
// Authenticates the user and redirects to the dashboard after success.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import GoogleAuthButton from "../components/auth/GoogleAuthButton";
import DemoPersonaPicker from "../components/auth/DemoPersonaPicker";
import apiClient from "../utils/apiClient";
import { validateLoginForm } from "../utils/auth/authValidation";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  async function submit(event) {
    event.preventDefault();

    const form = event.currentTarget;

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
      subtitle="Login to access your personal health dashboard."
    >
      <form onSubmit={submit} className="space-y-4">
        {error && <div className="alert alert-danger">{error}</div>}

        <div>
          <label htmlFor="login-identifier" className="mb-1.5 block">
            Username or Email
          </label>
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            placeholder="you@example.com"
            className="input"
            autoComplete="username"
            required
          />
          {fieldErrors.identifier && (
            <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
              {fieldErrors.identifier}
            </p>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="login-password">Password</label>
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-blue-600 hover:underline dark:text-sky-400"
            >
              Forgot password?
            </Link>
          </div>
          <input
            id="login-password"
            name="password"
            type="password"
            placeholder="Enter your password"
            className="input"
            autoComplete="current-password"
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
          <span>{loading ? "Logging in..." : "Login"}</span>
          {!loading && <ArrowRight size={16} />}
        </button>

        <GoogleAuthButton
          mode="signin"
          disabled={loading}
          onError={setError}
        />

        <p className="pt-1 text-center text-sm text-slate-600 dark:text-slate-400">
          Don't have an account?
          <Link
            to="/signup"
            className="ml-1 font-semibold text-blue-600 hover:underline dark:text-sky-400"
          >
            Create account
          </Link>
        </p>
      </form>

      <DemoPersonaPicker disabled={loading} onError={setError} />
    </AuthLayout>
  );
}
