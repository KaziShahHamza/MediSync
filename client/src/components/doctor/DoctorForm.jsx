// client/src/components/doctor/DoctorForm.jsx

// Renders the animated, dark-mode-aware add/edit doctor form inside a modal.
// Combines doctor information, professional details, and chamber management.

import { AlertCircle, Stethoscope, X } from "lucide-react";

import { AnimatedModal } from "../motion/MotionPrimitives";
import ChamberForm from "./chamber/ChamberForm";
import DoctorFormSection from "./DoctorFormSection";
import { MultiSelect, SelectField } from "./DoctorFormFields";

import primaryHospitals from "../../data/doctor/primaryHospitals";
import {
  days,
  designations,
  degrees,
  specialties,
} from "../../data/doctor/doctorData";

import { lastVisitYears } from "../../utils/doctor/doctorFormUtils";

export default function DoctorForm({
  open = false,
  form,
  editingId,
  formError = "",
  onChange,
  onSubmit,
  onReset,
  setForm,
  onClose,
}) {
  // Update a multi-select field with all selected values.
  function updateMultiSelect(field, event) {
    const values = Array.from(
      event.target.selectedOptions,
      (option) => option.value,
    );

    setForm((previousForm) => ({
      ...previousForm,
      [field]: values,
    }));
  }

  // Reset the form before closing the modal.
  function handleCancel() {
    onReset();
    onClose();
  }

  return (
    <AnimatedModal
      open={open}
      onBackdropClick={onClose}
      ariaLabelledBy="doctor-form-title"
      panelClassName="glass-modal-panel flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
    >
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--color-border)] bg-transparent px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-xs">
            <Stethoscope size={18} />
          </div>

          <div>
            <h2
              id="doctor-form-title"
              className="text-lg font-semibold text-[var(--color-heading)] sm:text-xl"
            >
              {editingId ? "Update Doctor" : "Add Doctor"}
            </h2>

            <p className="mt-0.5 text-xs text-[var(--color-muted)] sm:text-sm">
              {editingId
                ? "Update the doctor's professional details and chambers."
                : "Add a doctor to your MediSync health record."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCancel}
          className="shrink-0 rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)]"
          aria-label="Close doctor form"
        >
          <X size={20} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <form
          id="doctor-form"
          onSubmit={onSubmit}
          noValidate
          className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2"
        >
          <DoctorFormSection title="Basic Information">
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]">
                  Doctor Name{" "}
                  <span className="text-xs font-normal text-[var(--color-muted)]">
                    (required)
                  </span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Dr. John Doe"
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]">
                  BMDC Registration No.
                </label>

                <input
                  type="text"
                  name="bmdcRegNo"
                  value={form.bmdcRegNo}
                  onChange={onChange}
                  placeholder="A-12345"
                  className="input"
                />
              </div>

              <SelectField
                label="Designation"
                name="designation"
                value={form.designation}
                onChange={onChange}
                options={designations}
                placeholder="Select designation"
              />

              <SelectField
                label="Primary Hospital"
                name="primaryHospital"
                value={form.primaryHospital}
                onChange={onChange}
                options={primaryHospitals}
                placeholder="Select primary hospital"
              />

              <SelectField
                label="Last Visit"
                name="lastVisit"
                value={form.lastVisit}
                onChange={onChange}
                options={lastVisitYears}
                placeholder="Select year"
              />
            </div>
          </DoctorFormSection>

          <DoctorFormSection title="Professional Information" className="h-full">
            <div className="flex flex-1 flex-col gap-4">
              <MultiSelect
                label="Degrees"
                options={degrees}
                value={form.degrees}
                onChange={(event) => updateMultiSelect("degrees", event)}
                placeholder="Select degrees"
                className="flex-1"
              />

              <MultiSelect
                label="Specialities"
                options={specialties}
                value={form.specialities}
                onChange={(event) => updateMultiSelect("specialities", event)}
                placeholder="Select specialities"
                className="flex-1"
              />
            </div>
          </DoctorFormSection>

          <DoctorFormSection title="Chambers" className="lg:col-span-2">
            <ChamberForm form={form} setForm={setForm} days={days} />
          </DoctorFormSection>
        </form>
      </div>

      {/* Sticky footer with inline error feedback and action buttons. */}
      <div className="flex shrink-0 flex-col gap-3 border-t border-[var(--color-border)] bg-transparent px-5 py-4 sm:px-6">
        {formError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3.5 py-2.5 text-sm text-[var(--color-danger)]"
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="doctor-form"
            className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
          >
            {editingId ? "Update Doctor" : "Add Doctor"}
          </button>
        </div>
      </div>
    </AnimatedModal>
  );
}
