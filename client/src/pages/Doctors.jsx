// client/src/pages/Doctors.jsx

// Renders the redesigned doctor directory with search, dark mode, and motion.
// Handles doctor listing, creation, editing, deletion, and detail inspection.

import { useState } from "react";
import { Plus, Stethoscope } from "lucide-react";

import { useDoctors } from "../context/DoctorContext";
import { useDoctorForm } from "../hooks/useDoctorForm";

import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import DoctorCard from "../components/doctor/DoctorCard";
import DoctorForm from "../components/doctor/DoctorForm";
import DoctorModal from "../components/doctor/DoctorModal";
import {
  PageTransition,
  StaggerItem,
  StaggerList,
} from "../components/motion/MotionPrimitives";

export default function Doctors() {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { doctors, fetchDoctors, doctorLimitReached, maxDoctors } =
    useDoctors();

  const {
    form,
    setForm,
    editingId,
    formError,
    selectedDoctor,
    setSelectedDoctor,
    handleChange,
    editDoctor,
    resetForm,
    saveDoctor,
    deleteDoctor,
  } = useDoctorForm(fetchDoctors, () => setIsFormModalOpen(false));

  function handleAddDoctor() {
    if (doctorLimitReached) {
      return;
    }

    resetForm();
    setIsFormModalOpen(true);
  }

  function handleEditDoctor(doctor) {
    editDoctor(doctor);
    setIsFormModalOpen(true);
  }

  function handleCloseFormModal() {
    resetForm();
    setIsFormModalOpen(false);
  }

  // Confirms and permanently deletes the selected doctor.
  async function handleConfirmDelete() {
    if (!deleteTargetId) {
      return;
    }

    setDeleting(true);
    try {
      await deleteDoctor(deleteTargetId);
      setDeleteTargetId(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <PageTransition>
      <main className="container space-y-6 py-6">
        {/* Page header with quota pill and gradient Add Doctor CTA. */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-sm">
              <Stethoscope size={22} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight text-[var(--color-heading)]">
                  Doctors
                </h1>

                <span className="glass-surface rounded-full px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted)]">
                  {doctors.length}/{maxDoctors} saved
                </span>
              </div>

              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Keep your doctors, specialties, chambers, and visit fees
                organized in one place.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddDoctor}
            disabled={doctorLimitReached}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Plus size={18} />
            {doctorLimitReached ? "Doctor Limit Reached" : "Add Doctor"}
          </button>
        </header>

        <section>
          {doctors.length === 0 ? (
            <div className="glass-surface rounded-2xl !border-dashed p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Stethoscope size={26} />
              </div>

              <h2 className="mt-4 text-lg font-semibold text-[var(--color-heading)]">
                No doctors added yet
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-muted)]">
                Add your doctor information to keep your healthcare contacts,
                chambers, and visiting hours ready whenever you need them.
              </p>

              <button
                type="button"
                onClick={handleAddDoctor}
                disabled={doctorLimitReached}
                className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={17} />
                Add Your First Doctor
              </button>
            </div>
          ) : (
            <StaggerList className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {doctors.map((doctor) => (
                <StaggerItem key={doctor._id}>
                  <DoctorCard
                    doctor={doctor}
                    onEdit={handleEditDoctor}
                    onDelete={(id) => setDeleteTargetId(id)}
                    onOpen={setSelectedDoctor}
                  />
                </StaggerItem>
              ))}
            </StaggerList>
          )}
        </section>

        <DoctorForm
          open={isFormModalOpen}
          form={form}
          editingId={editingId}
          formError={formError}
          onChange={handleChange}
          onSubmit={saveDoctor}
          onReset={resetForm}
          setForm={setForm}
          onClose={handleCloseFormModal}
        />

        <DoctorModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
          onEdit={handleEditDoctor}
          onDelete={(id) => setDeleteTargetId(id)}
        />

        <ConfirmDeleteModal
          open={Boolean(deleteTargetId)}
          title="Delete Doctor?"
          message="Are you really sure you want to delete this doctor? This action cannot be undone."
          confirmLabel="Delete Doctor"
          loading={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTargetId(null)}
        />
      </main>
    </PageTransition>
  );
}
