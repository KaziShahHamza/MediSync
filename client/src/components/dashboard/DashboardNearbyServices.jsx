// client/src/components/dashboard/DashboardNearbyServices.jsx

// Renders compact horizontal quick-access cards for nearby healthcare services via Google Maps.
// Highlights ambulance access with Warm Coral urgent accents while eliminating empty card space.

import { Ambulance, ExternalLink, Hospital, Pill } from "lucide-react";

import { openGoogleMapsSearch } from "../../utils/maps";
import {
  InteractiveCard,
  StaggerItem,
  StaggerList,
} from "../motion/MotionPrimitives";

// Define the nearby healthcare services available from the dashboard.
const services = [
  {
    title: "Pharmacies Near Me",
    description: "Nearby pharmacies & medicine stores",
    query: "pharmacy",
    icon: Pill,
    urgent: false,
  },
  {
    title: "Hospitals Near Me",
    description: "Nearby hospitals & medical centers",
    query: "hospital",
    icon: Hospital,
    urgent: false,
  },
  {
    title: "Ambulances Near Me",
    description: "Emergency ambulance services nearby",
    query: "ambulance service",
    icon: Ambulance,
    urgent: true,
  },
];

// Render the nearby healthcare service shortcut section.
export default function DashboardNearbyServices() {
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="section-title">Nearby Healthcare Services</h2>
      </div>

      <StaggerList className="grid gap-5 md:grid-cols-3">
        {services.map((service) => (
          <StaggerItem key={service.query}>
            <NearbyServiceCard {...service} />
          </StaggerItem>
        ))}
      </StaggerList>
    </>
  );
}

// Render a compact horizontal healthcare service tile.
function NearbyServiceCard({ title, description, query, icon: Icon, urgent }) {
  // Open the corresponding Google Maps search when the card is clicked.
  const handleClick = () => {
    openGoogleMapsSearch(query);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="block h-full w-full text-left"
    >
      <InteractiveCard
        className={`glass-surface group flex h-full items-center gap-4 rounded-2xl border !p-4 transition ${
          urgent
            ? "hover:border-[var(--color-danger-border)]"
            : "hover:border-[var(--color-border-accent)]"
        }`}
      >
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
            urgent
              ? "bg-[var(--color-danger-soft)] text-[var(--color-danger)]"
              : "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
          }`}
        >
          <Icon size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className={`truncate text-sm font-semibold text-[var(--color-heading)] transition sm:text-base ${
              urgent
                ? "group-hover:text-[var(--color-danger)]"
                : "group-hover:text-[var(--color-primary)]"
            }`}
          >
            {title}
          </h3>

          <p className="mt-0.5 text-xs text-[var(--color-muted)] sm:text-sm">
            {description}
          </p>
        </div>

        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-muted)] transition ${
            urgent
              ? "group-hover:bg-[var(--color-danger-soft)] group-hover:text-[var(--color-danger)]"
              : "group-hover:bg-[var(--color-primary-soft)] group-hover:text-[var(--color-primary)]"
          }`}
        >
          <ExternalLink size={15} />
        </div>
      </InteractiveCard>
    </button>
  );
}
