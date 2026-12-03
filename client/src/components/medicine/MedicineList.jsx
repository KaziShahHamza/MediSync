// client/src/components/medicine/MedicineList.jsx

// Displays active and completed medicines with segmented tabs and quick search.
// Owns the selected medicine state and controls the detail modal.

import { useMemo, useState } from "react";
import { Pill, PlusCircle, Search } from "lucide-react";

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
  const [searchQuery, setSearchQuery] = useState("");

  // Separates active and completed medicines for tab counts and filtering.
  const activeMedicines = useMemo(
    () => medicines.filter((medicine) => medicine?.isActive !== false),
    [medicines],
  );

  const pastMedicines = useMemo(
    () => medicines.filter((medicine) => medicine?.isActive === false),
    [medicines],
  );

  // Applies tab selection and case-insensitive search filtering.
  const filteredMedicines = useMemo(() => {
    const baseList =
      activeTab === "active"
        ? activeMedicines
        : activeTab === "past"
          ? pastMedicines
          : medicines;

    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return baseList;
    }

    return baseList.filter((medicine) => {
      const name = String(medicine?.name || "").toLowerCase();
      const type = String(medicine?.type || "").toLowerCase();
      return name.includes(query) || type.includes(query);
    });
  }, [activeTab, activeMedicines, pastMedicines, medicines, searchQuery]);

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
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
        <p className="text-sm text-[var(--color-muted)]">
          Loading medicines...
        </p>
      </section>
    );
  }

  // Shows an empty state when no medicines have been added.
  if (medicines.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] p-10 text-center">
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
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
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
        {/* Segmented filter tabs and search bar. */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter medicines by status"
            className="inline-flex w-fit rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-1"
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
                      ? "bg-[var(--color-surface)] text-[var(--color-primary)] shadow-xs"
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

          <div className="relative w-full sm:w-64">
            <Search
              size={15}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-muted)]"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search medicines..."
              aria-label="Search medicines"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] py-2 pr-3 pl-9 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
        </div>

        {/* Filtered medicine grid or no-matches state. */}
        {filteredMedicines.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
            <p className="text-sm font-medium text-[var(--color-heading)]">
              No matching medicines found
            </p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Try switching tabs or clearing your search query.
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
