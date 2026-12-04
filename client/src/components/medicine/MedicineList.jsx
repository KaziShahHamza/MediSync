// client/src/components/medicine/MedicineList.jsx

// Displays active and completed medicines with segmented tabs and quick search.
// Owns the selected medicine state and controls the detail modal.

import { useMemo, useState } from "react";
import { Pill, PlusCircle } from "lucide-react";

import MedicineCard from "./MedicineCard";
import MedicineImageModal from "./modal/MedicineImageModal";
import { StaggerItem, StaggerList } from "../motion/MotionPrimitives";

export default function MedicineList({
  medicines = [],
  onEdit,
  onDelete,
  onAdd,
  loading = false,
}) {
  // Stores the medicine currently selected for detailed inspection.
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  // Separates active and completed medicines for tab counts and filtering.
  const activeMedicines = useMemo(
    () => medicines.filter((medicine) => medicine?.isActive !== false),
    [medicines],
  );

  const pastMedicines = useMemo(
    () => medicines.filter((medicine) => medicine?.isActive === false),
    [medicines],
  );

  // Applies tab selection filtering.
  const filteredMedicines = useMemo(() => {
    return activeTab === "active"
      ? activeMedicines
      : activeTab === "past"
        ? pastMedicines
        : medicines;
  }, [activeTab, activeMedicines, pastMedicines, medicines]);

  // Opens the detail modal for the selected medicine.
  function handleView(medicine) {
    setSelectedMedicine(medicine);
  }

  // Clears the selected medicine and closes the detail modal.
  function handleCloseModal() {
    setSelectedMedicine(null);
  }

  // Shows a loading state while the initial medicine list is unavailable.
  if (loading && medicines.length === 0) {
    return (
      <section className="glass-surface rounded-2xl p-10 text-center">
        <p className="text-sm text-[var(--color-muted)]">
          Loading medicines...
        </p>
      </section>
    );
  }

  // Shows an empty state when no medicines have been added.
  if (medicines.length === 0) {
    return (
      <section className="glass-surface rounded-2xl !border-dashed p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <Pill size={26} />
        </div>

        <h3 className="mt-4 text-lg font-semibold text-[var(--color-heading)]">
          No medicines added yet
        </h3>

        <p className="mx-auto mt-1.5 max-w-md text-sm text-[var(--color-muted)]">
          Add your medicines to track daily dosage schedules, treatment periods,
          and estimated monthly costs.
        </p>

        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
          >
            <PlusCircle size={17} />
            Add Your First Medicine
          </button>
        )}
      </section>
    );
  }

  const tabs = [
    { id: "all", label: "All", count: medicines.length },
    { id: "active", label: "Active", count: activeMedicines.length },
    { id: "past", label: "Past", count: pastMedicines.length },
  ];

  return (
    <>
      <div className="space-y-5">
        {/* Segmented filter tabs. */}
        <div className="flex items-center">
          <div
            role="tablist"
            aria-label="Filter medicines by status"
            className="glass-surface inline-flex w-fit rounded-xl p-1"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? "glass-surface !border-[var(--color-primary)]/35 text-[var(--color-primary)]"
                      : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[11px] ${
                      isSelected
                        ? "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                        : "bg-[var(--color-border)]/60 text-[var(--color-muted)]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered medicine grid or empty-tab state. */}
        {filteredMedicines.length === 0 ? (
          <div className="glass-surface rounded-2xl p-8 text-center">
            <p className="text-sm font-medium text-[var(--color-heading)]">
              No medicines in this category
            </p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Try switching tabs to view your other medicines.
            </p>
          </div>
        ) : (
          <StaggerList className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredMedicines.map((medicine) => (
              <StaggerItem key={medicine._id} className="h-full">
                <MedicineCard
                  medicine={medicine}
                  onView={handleView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </StaggerItem>
            ))}
          </StaggerList>
        )}
      </div>

      {/* Displays detailed information for the selected medicine. */}
      <MedicineImageModal
        medicine={selectedMedicine}
        onClose={handleCloseModal}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </>
  );
}
