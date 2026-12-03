// client/src/components/medicine/modal/MedicineFormModal.jsx

// Provides the animated modal container for adding or editing a medicine.
// Handles Escape-key and backdrop interactions independently from the form.

import { useEffect } from "react";

import { AnimatedModal } from "../../motion/MotionPrimitives";
import MedicineForm from "./MedicineForm";

export default function MedicineFormModal({
  medicine = null,
  editing = false,
  onSave,
  onClose,
  loading = false,
}) {
  // Register the Escape-key handler only while the modal is active.
  useEffect(() => {
    if (!editing) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [editing, onClose]);

  return (
    <AnimatedModal
      open={editing}
      onBackdropClick={onClose}
      ariaLabel={medicine ? "Edit medicine" : "Add medicine"}
      panelClassName="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
    >
      {/* The key creates a fresh form state for each medicine. */}
      <MedicineForm
        key={medicine?._id ?? "new"}
        onSave={onSave}
        editing={medicine}
        onCancel={onClose}
        loading={loading}
      />
    </AnimatedModal>
  );
}
