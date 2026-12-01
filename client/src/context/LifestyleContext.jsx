// client/src/context/LifestyleContext.jsx

// Provides global lifestyle assessment state and API operations via apiClient.
// Manages assessment history, latest results, saving, loading, and errors.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import apiClient from "../utils/apiClient";
import { useAuth } from "./AuthContext";

const LifestyleContext = createContext(null);

const MAX_ASSESSMENTS = 7;

export function LifestyleProvider({ children }) {
  const { user } = useAuth();

  const [assessments, setAssessments] = useState([]);
  const [latestAssessment, setLatestAssessment] = useState(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetches assessment history from the authenticated lifestyle endpoint.
  const fetchAssessments = useCallback(async () => {
    if (!user) {
      setAssessments([]);
      return [];
    }

    try {
      const data = await apiClient("/api/lifestyle");
      const nextAssessments = (data?.assessments || []).slice(0, MAX_ASSESSMENTS);

      setAssessments(nextAssessments);

      return nextAssessments;
    } catch (err) {
      console.error("Fetch lifestyle assessments error:", err);

      setError(err.message || "Failed to load lifestyle assessments");

      return [];
    }
  }, [user]);

  // Fetches the most recent lifestyle assessment for the user.
  const fetchLatestAssessment = useCallback(async () => {
    if (!user) {
      setLatestAssessment(null);
      return null;
    }

    try {
      const data = await apiClient("/api/lifestyle/latest");

      setLatestAssessment(data?.assessment || null);

      return data?.assessment || null;
    } catch (err) {
      console.error("Fetch latest lifestyle assessment error:", err);

      setError(err.message || "Failed to load latest lifestyle assessment");

      return null;
    }
  }, [user]);

  // Saves a new assessment and updates both local assessment states.
  const saveAssessment = useCallback(
    async (answers) => {
      if (!user) {
        throw new Error("Please log in to save your lifestyle assessment.");
      }

      try {
        setSaving(true);
        setError("");

        const data = await apiClient("/api/lifestyle", {
          method: "POST",
          body: {
            answers,
          },
        });

        const savedAssessment = data.assessment;

        setLatestAssessment(savedAssessment);

        setAssessments((previousAssessments) => {
          const updatedAssessments = [
            savedAssessment,
            ...previousAssessments.filter(
              (assessment) => assessment._id !== savedAssessment._id,
            ),
          ];

          return updatedAssessments.slice(0, MAX_ASSESSMENTS);
        });

        return savedAssessment;
      } catch (err) {
        console.error("Save lifestyle assessment error:", err);

        setError(err.message || "Failed to save lifestyle assessment");

        throw err;
      } finally {
        setSaving(false);
      }
    },
    [user],
  );

  // Loads both history and latest assessment when authentication changes.
  useEffect(() => {
    if (!user) {
      setAssessments([]);
      setLatestAssessment(null);
      setError("");
      return;
    }

    let active = true;

    const loadLifestyleData = async () => {
      try {
        setLoading(true);
        setError("");

        await Promise.all([fetchAssessments(), fetchLatestAssessment()]);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadLifestyleData();

    return () => {
      active = false;
    };
  }, [user, fetchAssessments, fetchLatestAssessment]);

  // Exposes lifestyle state and API operations through the context.
  const value = {
    assessments,
    latestAssessment,
    loading,
    saving,
    error,
    saveAssessment,
    fetchAssessments,
    fetchLatestAssessment,
  };

  return (
    <LifestyleContext.Provider value={value}>
      {children}
    </LifestyleContext.Provider>
  );
}

export function useLifestyle() {
  const context = useContext(LifestyleContext);

  if (!context) {
    throw new Error("useLifestyle must be used inside a LifestyleProvider");
  }

  return context;
}
