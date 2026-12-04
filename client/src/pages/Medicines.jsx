// client/src/pages/Medicines.jsx

// Renders the redesigned medicine management workspace with dark-mode support.
// Coordinates medicine creation, editing, deletion, cost summary, and modal state.

import { useState } from "react";
import { Pill, PlusCircle } from "lucide-react";

import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import MedicineFormModal from "../components/medicine/modal/MedicineFormModal";
import MedicineList from "../components/medicine/MedicineList";
import MedicineMonthlyCost from "../components/medicine/MedicineMonthlyCost";
import { PageTransition } from "../components/motion/MotionPrimitives";

import useMedicines from "../hooks/useMedicines";

// Provides the main medicine management interface.
export default function Medicines() {
  const {
    medicines,
    loading,
    createMedicine,
    updateMedicine,
    deleteMedicine,
    medicineLimitReached,
    maxMedicines,
  } = useMedicines();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Opens the form in create mode.
  function openAddForm() {
    if (medicineLimitReached) {
      return;
    }

    setEditing(null);
    setFormOpen(true);
  }

  // Opens the form with the selected medicine.
  function openEditForm(medicine) {
    setEditing(medicine);
    setFormOpen(true);
  }

  // Closes the form unless a medicine operation is in progress.
  function closeForm() {
    if (loading) {
      return;
    }

    setFormOpen(false);
    setEditing(null);
  }

  // Saves either a new medicine or an existing medicine.
  async function handleSave(medicineData) {
    try {
      if (editing?._id) {
        await updateMedicine(editing._id, medicineData);
      } else {
        await createMedicine(medicineData);
      }

      setFormOpen(false);
      setEditing(null);
    } catch (error) {
      console.error("Failed to save medicine:", error);
      window.alert(error?.message || "Failed to save medicine.");
    }
  }

  // Opens the delete confirmation dialog for the selected medicine.
  function requestDelete(id) {
    setDeleteTargetId(id);
  }

  // Confirms and removes a medicine record.
  async function confirmDelete() {
    if (!deleteTargetId) {
      return;
    }

    setDeleting(true);
    try {
      await deleteMedicine(deleteTargetId);

      if (editing?._id === deleteTargetId) {
        setFormOpen(false);
        setEditing(null);
      }

      setDeleteTargetId(null);
    } catch (error) {
      console.error("Failed to delete medicine:", error);
      window.alert(error?.message || "Failed to delete medicine.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <PageTransition>
      <main className="container space-y-6 py-6">
        {/* Page heading, quota indicator, and primary creation action. */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-sm">
              <Pill size={22} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight text-[var(--color-heading)]">
                  Medicines
                </h1>

                <span className="glass-surface rounded-full px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted)]">
                  {medicines.length}/{maxMedicines} saved
                </span>
              </div>

              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Manage your active prescriptions, dosage schedules, treatment
                periods, and monthly costs.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            disabled={medicineLimitReached || loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <PlusCircle size={18} />

            {medicineLimitReached ? "Medicine Limit Reached" : "Add Medicine"}
          </button>
        </header>

        {/* Displays the calculated monthly medicine cost and status counts. */}
        <MedicineMonthlyCost medicines={medicines} />

        {/* Displays searchable, tabbed medicine records and actions. */}
        <MedicineList
          medicines={medicines}
          onEdit={openEditForm}
          onDelete={requestDelete}
          onAdd={openAddForm}
          loading={loading}
        />

        {/* Provides the create and edit medicine form. */}
        <MedicineFormModal
          medicine={editing}
          editing={formOpen}
          onSave={handleSave}
          onClose={closeForm}
          loading={loading}
        />

        {/* Confirms permanent medicine deletion. */}
        <ConfirmDeleteModal
          open={Boolean(deleteTargetId)}
          title="Delete Medicine?"
          message="Are you really sure you want to delete this medicine? This action cannot be undone."
          confirmLabel="Delete Medicine"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTargetId(null)}
        />
      </main>
    </PageTransition>
  );
}
