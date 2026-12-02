// client/src/components/auth/DemoPersonaPicker.jsx

// Renders quick-access buttons for a 2-hour writable guest session and read-only demos.
// Authenticates via POST /api/auth/guest or POST /api/auth/demo.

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
    <div className="mt-6 space-y-5 border-t border-slate-200 pt-5">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Instant Sandbox
          </p>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
            2h Writable
          </span>
        </div>

        <button
          type="button"
          disabled={isBusy}
          onClick={handleStartGuest}
          className="w-full rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-800 transition hover:border-sky-300 hover:bg-sky-100 disabled:opacity-60"
        >
          {activeKey === "guest"
            ? "Starting guest session..."
            : "Continue as Guest (2-Hour Full Trial)"}
        </button>
      </div>

      {personas.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Or Explore Read-Only Personas
            </p>
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800">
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
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left transition hover:border-sky-300 hover:bg-sky-50 disabled:opacity-60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-800">
                      {loadingThis ? "Loading..." : persona.name}
                    </span>
                    {persona.bloodGroup && (
                      <span className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-rose-600 ring-1 ring-slate-200">
                        {persona.bloodGroup}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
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
