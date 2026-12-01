// client/src/context/DoctorContext.jsx

// Provides global doctor data and doctor API access.
// Loads the authenticated user's doctors via apiClient and exposes shared state.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import apiClient from "../utils/apiClient";
import { useAuth } from "./AuthContext";

const DoctorContext = createContext(null);

export const MAX_DOCTORS_PER_USER = 5;

export function DoctorProvider({ children }) {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);

  // Fetches the authenticated user's doctors from the backend.
  const fetchDoctors = useCallback(async () => {
    if (!user) {
      setDoctors([]);
      return;
    }

    try {
      const data = await apiClient("/api/doctors");

      setDoctors(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch doctors error:", error);
    }
  }, [user]);

  // Loads doctors when an authenticated user is present.
  useEffect(() => {
    if (!user) {
      return;
    }

    let cancelled = false;

    apiClient("/api/doctors")
      .then((data) => {
        if (!cancelled) {
          setDoctors(Array.isArray(data) ? data : []);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          console.error("Fetch doctors error:", error);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const activeDoctors = user ? doctors : [];
  const doctorLimitReached = activeDoctors.length >= MAX_DOCTORS_PER_USER;

  // Exposes doctor state and refresh operations to consumers.
  return (
    <DoctorContext.Provider
      value={{
        doctors: activeDoctors,
        setDoctors,
        fetchDoctors,
        doctorLimitReached,
        maxDoctors: MAX_DOCTORS_PER_USER,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
}

export function useDoctors() {
  const context = useContext(DoctorContext);

  if (!context) {
    throw new Error("useDoctors must be used inside DoctorProvider");
  }

  return context;
}
