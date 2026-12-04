// client/src/App.jsx

// Configures application providers, routing, navigation, and global browser behavior.
// Defines public and protected application routes.

import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  useLocation,
} from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";

import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { MedicineProvider } from "./context/MedicineContext";
import { ProfileProvider } from "./context/ProfileContext";
import { PrescriptionProvider } from "./context/PrescriptionContext";
import { DoctorProvider } from "./context/DoctorContext";
import { ReportProvider } from "./context/ReportContext";
import { LifestyleProvider } from "./context/LifestyleContext";
import { ChatbotProvider } from "./context/ChatbotContext";

import Navbar, {
  ProtectedRoute,
  ScrollToTop,
} from "./components/navbar/Navbar";

import Footer from "./components/footer/Footer";
import AnalyticsTracker from "./components/analytics/AnalyticsTracker";
import DemoModeBanner from "./components/auth/DemoModeBanner";
import { MotionRoot } from "./components/motion/MotionPrimitives";

// Lazily load route pages so each view is fetched on demand.
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const Profile = lazy(() => import("./pages/Profile"));
const Medicines = lazy(() => import("./pages/Medicines"));
const Health = lazy(() => import("./pages/Health"));
const Prescriptions = lazy(() => import("./pages/Prescriptions"));
const Reports = lazy(() => import("./pages/Reports"));
const Doctors = lazy(() => import("./pages/Doctors"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Settings = lazy(() => import("./pages/Settings"));
const LifestyleScore = lazy(() => import("./pages/LifestyleScore"));
const Assistant = lazy(() => import("./pages/Assistant"));
const BloodSearch = lazy(() => import("./pages/BloodSearch"));
const BloodRequest = lazy(() => import("./pages/BloodRequest"));
const HealthReportPrint = lazy(() => import("./pages/HealthReportPrint"));
const EmergencyCardPrint = lazy(() => import("./pages/EmergencyCardPrint"));

// Displays a lightweight fallback while a lazy-loaded route chunk is fetched.
function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500 dark:text-slate-400"
    >
      Loading...
    </div>
  );
}

// Renders navigation chrome on all pages except dedicated A4 print workspaces.
function AppHeaderChrome() {
  const { pathname } = useLocation();

  if (pathname.startsWith("/export/")) {
    return null;
  }

  return (
    <>
      <Navbar />
      <DemoModeBanner />
    </>
  );
}

// Renders the global footer on every page except the assistant and print workspaces.
function AppFooter() {
  const { pathname } = useLocation();

  if (pathname === "/assistant" || pathname.startsWith("/export/")) {
    return null;
  }

  return <Footer />;
}

export default function App() {
  // Request notification permission once when browser support is available.
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("Notification" in window) ||
      Notification.permission === "granted"
    ) {
      return;
    }

    Notification.requestPermission().catch(() => {});
  }, []);

  return (
    <ThemeProvider>
      <MotionRoot>
        <AuthProvider>
          <LifestyleProvider>
            <ProfileProvider>
              <MedicineProvider>
                <PrescriptionProvider>
                  <ReportProvider>
                    <DoctorProvider>
                      <ChatbotProvider>
                        <BrowserRouter>
                          <AnalyticsTracker />
                          <ScrollToTop />

                          <AppHeaderChrome />

                          <main>
                            <Suspense fallback={<RouteFallback />}>
                              <Routes>
                                {/* Public application routes. */}
                                <Route path="/" element={<Home />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/signup" element={<Signup />} />
                                <Route
                                  path="/forgot-password"
                                  element={<ForgotPassword />}
                                />
                                <Route
                                  path="/lifestyle"
                                  element={<LifestyleScore />}
                                />
                                <Route
                                  path="/blood-search"
                                  element={<BloodSearch />}
                                />
                                <Route
                                  path="/blood-request"
                                  element={<BloodRequest />}
                                />

                                {/* Protected application routes. */}
                                <Route
                                  element={
                                    <ProtectedRoute>
                                      <Outlet />
                                    </ProtectedRoute>
                                  }
                                >
                                  <Route
                                    path="/dashboard"
                                    element={<Dashboard />}
                                  />
                                  <Route
                                    path="/medicines"
                                    element={<Medicines />}
                                  />
                                  <Route path="/health" element={<Health />} />
                                  <Route
                                    path="/prescriptions"
                                    element={<Prescriptions />}
                                  />
                                  <Route
                                    path="/assistant"
                                    element={<Assistant />}
                                  />
                                  <Route
                                    path="/reports"
                                    element={<Reports />}
                                  />
                                  <Route
                                    path="/doctors"
                                    element={<Doctors />}
                                  />
                                  <Route
                                    path="/profile"
                                    element={<Profile />}
                                  />
                                  <Route
                                    path="/settings"
                                    element={<Settings />}
                                  />
                                  <Route
                                    path="/export/health-report"
                                    element={<HealthReportPrint />}
                                  />
                                  <Route
                                    path="/export/emergency-card"
                                    element={<EmergencyCardPrint />}
                                  />
                                </Route>
                              </Routes>
                            </Suspense>
                          </main>

                          <AppFooter />
                        </BrowserRouter>
                      </ChatbotProvider>
                    </DoctorProvider>
                  </ReportProvider>
                </PrescriptionProvider>
              </MedicineProvider>
            </ProfileProvider>
          </LifestyleProvider>
        </AuthProvider>
      </MotionRoot>
    </ThemeProvider>
  );
}
