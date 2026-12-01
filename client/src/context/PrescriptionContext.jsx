// client/src/context/PrescriptionContext.jsx

// Provides prescription records and prescription API operations.
// Keeps prescription state synchronized with the backend via apiClient.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import apiClient from "../utils/apiClient";
import { useAuth } from "./AuthContext";

const PrescriptionContext = createContext(null);

export const MAX_PRESCRIPTIONS_PER_USER = 5;

// Provides prescription state and operations to child components.
export function PrescriptionProvider({ children }) {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetches prescriptions belonging to the authenticated user.
  const fetchPrescriptions = useCallback(async () => {
    if (!user) {
      setPrescriptions([]);
      return;
    }

    setLoading(true);

    try {
      const data = await apiClient("/api/prescriptions");

      setPrescriptions(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Loads prescriptions automatically when the authenticated user changes.
  useEffect(() => {
    fetchPrescriptions().catch((error) => {
      console.error("Failed to fetch prescriptions:", error);
    });
  }, [fetchPrescriptions]);

  const prescriptionLimitReached =
    prescriptions.length >= MAX_PRESCRIPTIONS_PER_USER;

  return (
    <PrescriptionContext.Provider
      value={{
        prescriptions,
        setPrescriptions,
        loading,
        fetchPrescriptions,
        prescriptionLimitReached,
        maxPrescriptions: MAX_PRESCRIPTIONS_PER_USER,
      }}
    >
      {children}
    </PrescriptionContext.Provider>
  );
}

// Provides safe access to prescription context state.
export function usePrescriptions() {
  const context = useContext(PrescriptionContext);

  if (!context) {
    throw new Error(
      "usePrescriptions must be used within a PrescriptionProvider.",
    );
  }

  return context;
}
