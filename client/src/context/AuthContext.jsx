// client/src/context/AuthContext.jsx

// Provides global authentication state and cookie-backed session management.
// Revalidates the active session via /api/auth/me and clears it via /api/auth/logout.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import apiClient, { UNAUTHORIZED_EVENT } from "../utils/apiClient";
import { setCurrentUserRole } from "../utils/uploadToCloudinary";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    setCurrentUserRole(user?.role || null);
  }, [user]);

  // Revalidate the httpOnly cookie session on initial app load.
  useEffect(() => {
    let active = true;

    // Remove legacy localStorage session keys from pre-cookie builds.
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    async function verifySession() {
      try {
        const data = await apiClient("/api/auth/me", {
          skipUnauthorizedEvent: true,
        });

        if (active) {
          setUser(data?.user || null);
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    }

    verifySession();

    return () => {
      active = false;
    };
  }, []);

  // Reset user state whenever any API request reports an expired or invalid session.
  useEffect(() => {
    function handleUnauthorized() {
      setUser(null);
    }

    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);

    return () => {
      window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    };
  }, []);

  // Stores the authenticated user in memory after a successful login or signup.
  const login = useCallback((data) => {
    setUser(data?.user || null);
    setAuthLoading(false);
  }, []);

  // Clears the httpOnly session cookie and resets client auth state.
  const logout = useCallback(async () => {
    try {
      await apiClient("/api/auth/logout", {
        method: "POST",
        skipUnauthorizedEvent: true,
      });
    } catch {
      // Clear local auth state even if the network logout request fails.
    } finally {
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, authLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
