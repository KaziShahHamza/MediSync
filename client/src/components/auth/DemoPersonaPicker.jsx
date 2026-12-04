// client/src/components/auth/DemoPersonaPicker.jsx

// Renders quick-access buttons for a 2-hour writable guest session and read-only demos.
// Authenticates via POST /api/auth/guest or POST /api/auth/demo with Light/Dark support.

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import apiClient from "../../utils/apiClient";

export default function DemoPersonaPicker({ disabled = false, onError }) {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [personas, setPersonas] = useState([]);
  const [activeKey, setActiveKey] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadPersonas() {
      try {
        const data = await apiClient("/api/auth/demo-personas", {
          skipUnauthorizedEvent: true,
        });
        if (!cancelled && Array.isArray(data?.personas)) {
          setPersonas(data.personas);
        }
      } catch {
        // Keep guest and login controls usable even if demo metadata fails to load.
      }
    }

    loadPersonas();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleStartGuest() {
    setActiveKey("guest");
    onError?.("");

    try {
      const data = await apiClient("/api/auth/guest", {
        method: "POST",
        skipUnauthorizedEvent: true,
      });

      login(data);
      navigate("/dashboard");
    } catch (err) {
      onError?.(err?.message || "Failed to start guest session.");
    } finally {
      setActiveKey("");
    }
  }

  async function handleSelectPersona(personaKey) {
    setActiveKey(personaKey);
    onError?.("");

    try {
      const data = await apiClient("/api/auth/demo", {
        method: "POST",
        body: { personaKey },
        skipUnauthorizedEvent: true,
      });

      login(data);
      navigate("/dashboard");
    } catch (err) {
      onError?.(err?.message || "Failed to start demo session.");
    } finally {
      setActiveKey("");
    }
  }

  const isBusy = disabled || Boolean(activeKey);

  return (
    <div className="mt-6 space-y-5 border-t border-slate-200 pt-5 dark:border-slate-700">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Instant Sandbox
          </p>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
            2h Writable
          </span>
        </div>

        <button
          type="button"
          disabled={isBusy}
          onClick={handleStartGuest}
          className="w-full cursor-pointer rounded-xl border border-sky-200/90 px-4 py-2.5 text-sm font-semibold text-blue-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-300 disabled:opacity-60 dark:border-sky-500/35 dark:text-sky-300 dark:hover:border-sky-400/50"
          style={{ backgroundImage: "var(--gradient-brand-soft)" }}
        >
          {activeKey === "guest"
            ? "Starting guest session..."
            : "Continue as Guest (2-Hour Full Trial)"}
        </button>
      </div>

      {personas.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Or Explore Read-Only Personas
            </p>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
              View Only
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {personas.map((persona) => {
              const loadingThis = activeKey === persona.key;

              return (
                <button
                  key={persona.key}
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSelectPersona(persona.key)}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left transition hover:border-sky-300 hover:bg-sky-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-sky-500/40 dark:hover:bg-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {loadingThis ? "Loading..." : persona.name}
                    </span>
                    {persona.bloodGroup && (
                      <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[11px] font-semibold text-rose-600 ring-1 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30">
                        {persona.bloodGroup}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {persona.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
