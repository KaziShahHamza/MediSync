// client/src/context/ReportContext.jsx

// Provides medical report records and report API operations.
// Keeps report state available across protected application pages via apiClient.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import apiClient from "../utils/apiClient";
import { useAuth } from "./AuthContext";

const ReportContext = createContext(null);

export const MAX_REPORTS_PER_USER = 5;

// Provides report state and backend report operations.
export function ReportProvider({ children }) {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetches reports belonging to the authenticated user.
  const fetchReports = useCallback(async () => {
    if (!user) {
      setReports([]);
      return;
    }

    setLoading(true);

    try {
      const data = await apiClient("/api/reports");

      setReports(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Loads reports automatically when the authenticated user changes.
  useEffect(() => {
    fetchReports().catch((error) => {
      console.error("Failed to fetch reports:", error);
    });
  }, [fetchReports]);

  const reportLimitReached = reports.length >= MAX_REPORTS_PER_USER;

  return (
    <ReportContext.Provider
      value={{
        reports,
        setReports,
        loading,
        fetchReports,
        reportLimitReached,
        maxReports: MAX_REPORTS_PER_USER,
      }}
    >
      {children}
    </ReportContext.Provider>
  );
}

// Provides safe access to report context state.
export function useReports() {
  const context = useContext(ReportContext);

  if (!context) {
    throw new Error("useReports must be used within a ReportProvider.");
  }

  return context;
}
