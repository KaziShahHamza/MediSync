// client/src/pages/Doctors.jsx

// Renders the redesigned doctor directory with search, dark mode, and motion.
// Handles doctor listing, creation, editing, deletion, and detail inspection.

import { useMemo, useState } from "react";
import { Plus, Search, Stethoscope } from "lucide-react";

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
  const [searchQuery, setSearchQuery] = useState("");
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

  // Filters doctors by name, specialty, designation, or primary hospital.
  const filteredDoctors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return doctors;
    }

    return doctors.filter((doctor) => {
      const haystack = [
        doctor.name,
        doctor.designation,
        doctor.primaryHospital,
        ...(doctor.specialities || []),
        ...(doctor.degrees || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [doctors, searchQuery]);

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

                <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted)]">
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
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Plus size={18} />
            {doctorLimitReached ? "Doctor Limit Reached" : "Add Doctor"}
          </button>
        </header>

        <section>
          {doctors.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] p-10 text-center">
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
                className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={17} />
                Add Your First Doctor
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Search bar and visible count. */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[var(--color-muted)]">
                  Showing{" "}
                  <strong className="font-semibold text-[var(--color-heading)]">
                    {filteredDoctors.length}
                  </strong>{" "}
                  of {doctors.length}{" "}
                  {doctors.length === 1 ? "doctor" : "doctors"}
                </p>

                <div className="relative w-full sm:w-72">
                  <Search
                    size={15}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-muted)]"
                  />

                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search by name, specialty, hospital..."
                    aria-label="Search doctors"
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] py-2 pr-3 pl-9 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
              </div>

              {filteredDoctors.length === 0 ? (
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
                  <p className="text-sm font-medium text-[var(--color-heading)]">
                    No matching doctors found
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">
                    Try a different name, specialty, or hospital keyword.
                  </p>
                </div>
              ) : (
                <StaggerList className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredDoctors.map((doctor) => (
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
            </div>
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
