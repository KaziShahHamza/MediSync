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
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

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
    setFieldErrors({});

    try {
      const data = await apiClient("/api/auth/signup", {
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

      setError(err?.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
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
