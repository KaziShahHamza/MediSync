// client/src/hooks/useHealthLogs.js

// Fetches authenticated health logs and provides health-log creation via apiClient.
// Keeps health API communication and loading data synchronized in one hook.

import { useCallback, useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";
import apiClient from "../utils/apiClient";

export default function useHealthLogs() {
  const { user } = useAuth();
  const [logs, setLogs] = useState([]);

  const fetchLogs = useCallback(async () => {
    if (!user) {
      setLogs([]);
      return;
    }

    // Request the authenticated user's health records.
    const data = await apiClient("/api/health");

    // Normalize both array and wrapped API response formats.
    setLogs(Array.isArray(data) ? data : data?.logs || []);
  }, [user]);

  const addLog = useCallback(
    async (data) => {
      if (!user) {
        throw new Error("Authentication is required.");
      }

      const result = await apiClient("/api/health", {
        method: "POST",
        body: data,
      });

      // Refresh the local collection after successfully saving the log.
      await fetchLogs();

      return result;
    },
    [user, fetchLogs],
  );

  useEffect(() => {
    if (!user) {
      return;
    }

    let cancelled = false;

    async function loadHealthLogs() {
      try {
        const data = await apiClient("/api/health");

        // Ignore responses that finish after the hook has unmounted.
        if (!cancelled) {
          setLogs(Array.isArray(data) ? data : data?.logs || []);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to fetch health logs:", error);
        }
      }
    }

    loadHealthLogs();

    return () => {
      cancelled = true;
    };
  }, [user]);

  return {
    logs: user ? logs : [],
    addLog,
    fetchLogs,
  };
}
