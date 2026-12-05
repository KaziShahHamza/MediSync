// client/src/components/footer/Footer.jsx

// Renders the global MediSync application footer for Light and Dark modes.
// Provides quick navigation, blood network links, security notice, and medical disclaimer.

import { Link } from "react-router-dom";
import {
  Activity,
  Droplets,
  FileBarChart,
  FileImage,
  HeartPulse,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";

import logoIcon from "../../../assets/icon_3.png";
import { useAuth } from "../../context/AuthContext";

export default function Footer() {
  const { user } = useAuth();

  return (
    <footer className={`site-footer ${user ? "site-footer-auth-pad" : ""}`}>
      <div className="container">
        <div className="site-footer-main">
          {/* Application branding and privacy notice */}
          <div className="site-footer-brand">
            <Link to="/" className="site-footer-logo">
              <img
                src={logoIcon}
                alt="MediSync"
                className="site-footer-logo-image"
              />

              <div>
                <h2 className="site-footer-title">MediSync</h2>
                <p className="site-footer-tagline">
                  Personal Health & Care Companion
                </p>
              </div>
            </Link>

            <p className="site-footer-description">
              Organize your medicines, health logs, doctors, prescriptions, and
              AI insights in one private, responsive health workspace.
            </p>

            <div className="site-footer-security">
              <ShieldCheck size={16} />
              <span>Encrypted, account-scoped personal health records</span>
            </div>
          </div>

          {/* Primary navigation column */}
          <div className="site-footer-column">
            <h3 className="site-footer-heading">Quick Links</h3>

            <nav className="site-footer-links">
              {user ? (
                <>
                  <FooterLink to="/dashboard" icon={Activity}>
                    Dashboard
                  </FooterLink>
                  <FooterLink to="/health" icon={HeartPulse}>
                    Health Charts
                  </FooterLink>
                  <FooterLink to="/medicines" icon={Pill}>
                    My Medicines
                  </FooterLink>
                  <FooterLink to="/assistant" icon={Sparkles}>
                    AI Assistant
                  </FooterLink>
                </>
              ) : (
                <>
                  <FooterLink to="/" icon={HeartPulse}>
                    Home
                  </FooterLink>
                  <FooterLink to="/lifestyle" icon={Activity}>
                    Lifestyle Score
                  </FooterLink>
                  <FooterLink to="/login" icon={Pill}>
                    Login
                  </FooterLink>
                  <FooterLink to="/signup" icon={Sparkles}>
                    Create Account
                  </FooterLink>
                </>
              )}
            </nav>
          </div>

          {/* Records & urgent blood column */}
          <div className="site-footer-column">
            <h3 className="site-footer-heading">
              {user ? "Records & Blood" : "Blood Network"}
            </h3>

            <nav className="site-footer-links">
              {user ? (
                <>
                  <FooterLink to="/doctors" icon={Stethoscope}>
                    My Doctors
                  </FooterLink>
                  <FooterLink to="/prescriptions" icon={FileImage}>
                    My Prescriptions
                  </FooterLink>
                  <FooterLink to="/reports" icon={FileBarChart}>
                    My Reports
                  </FooterLink>
                  <FooterLink to="/blood-request" icon={Droplets} urgent>
                    Post Blood Request
                  </FooterLink>
                </>
              ) : (
                <>
                  <FooterLink to="/blood-search" icon={Droplets} urgent>
                    Search Blood Donors
                  </FooterLink>
                  <FooterLink to="/blood-request" icon={HeartPulse} urgent>
                    Post Blood Request
                  </FooterLink>
                </>
              )}
            </nav>
          </div>
        </div>

        {/* Footer bottom bar */}
        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} MediSync. All rights reserved.</p>

          <p className="site-footer-disclaimer">
            MediSync is a personal health management tool and does not replace
            professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Renders a reusable footer navigation link with optional urgent styling.
function FooterLink({ to, icon: Icon, urgent = false, children }) {
  return (
    <Link
      to={to}
      className={`site-footer-link ${urgent ? "site-footer-link-urgent" : ""}`}
    >
      <Icon size={16} strokeWidth={2} />
      <span>{children}</span>
    </Link>
  );
}
