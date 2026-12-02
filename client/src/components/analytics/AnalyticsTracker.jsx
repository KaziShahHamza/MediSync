// client/src/components/analytics/AnalyticsTracker.jsx

// Initializes Google Analytics 4 (when VITE_GA_MEASUREMENT_ID is set) and tracks SPA route changes.
// Also mounts Vercel Analytics and Speed Insights for production telemetry.

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

// Injects the GA4 gtag.js script once when a measurement ID is configured.
function ensureGaInitialized(measurementId) {
  if (typeof window === "undefined" || !measurementId) {
    return;
  }

  if (typeof window.gtag === "function") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { send_page_view: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export default function AnalyticsTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) {
      return;
    }

    ensureGaInitialized(GA_MEASUREMENT_ID);

    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: `${pathname}${search}`,
      });
    }
  }, [pathname, search]);

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
