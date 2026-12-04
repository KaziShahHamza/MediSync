// client/src/components/medical-record/MedicalRecordPage.jsx

// Provides the redesigned medical record gallery, search, and upload layout.
// Connects record cards, upload controls, animated detail modal, and delete confirmation.

import { useState } from "react";
import { FileImage, FileText } from "lucide-react";

import ConfirmDeleteModal from "../common/ConfirmDeleteModal";
import {
  PageTransition,
  StaggerItem,
  StaggerList,
} from "../motion/MotionPrimitives";
import MedicalRecordCard from "./MedicalRecordCard";
import MedicalRecordModal from "./MedicalRecordModal";
import MedicalRecordUpload from "./MedicalRecordUpload";

export default function MedicalRecordPage({
  config,
  records,
  title,
  file,
  selected,
  loading,
  uploadStatus,
  formError = "",
  limitReached,
  maxRecords,
  onTitleChange,
  onFileChange,
  onUpload,
  onOpen,
  onDelete,
  onClose,
}) {
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const hasRecords = records.length > 0;

  // Confirms and deletes the selected record.
  async function handleConfirmDelete() {
    if (!deleteTargetId) {
      return;
    }

    setDeleting(true);
    try {
      await onDelete(deleteTargetId);
      if (selected?._id === deleteTargetId) {
        onClose();
      }
      setDeleteTargetId(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <PageTransition>
      <main className="container space-y-6 py-6">
        {/* Page header with gradient icon badge and quota pill. */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-sm">
              <FileText size={22} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight text-[var(--color-heading)]">
                  {config.pageTitle}
                </h1>

                <span className="glass-surface rounded-full px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted)]">
                  {records.length}
                  {maxRecords ? `/${maxRecords}` : ""} saved
                </span>
              </div>

              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {config.pageDescription}
              </p>
            </div>
          </div>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_0.9fr]">
          <section>
            {hasRecords ? (
              <StaggerList className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {records.map((record) => (
                  <StaggerItem key={record._id} className="h-full">
                    <MedicalRecordCard
                      record={record}
                      onOpen={onOpen}
                      onDelete={(id) => setDeleteTargetId(id)}
                    />
                  </StaggerItem>
                ))}
              </StaggerList>
            ) : (
              <div className="glass-surface flex flex-col items-center justify-center rounded-2xl !border-dashed px-6 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                  <FileImage size={26} />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-[var(--color-heading)]">
                  {config.emptyTitle}
                </h3>

                <p className="mt-1.5 max-w-sm text-sm text-[var(--color-muted)]">
                  {config.emptyDescription}
                </p>
              </div>
            )}
          </section>

          <MedicalRecordUpload
            config={config}
            title={title}
            file={file}
            loading={loading}
            uploadStatus={uploadStatus}
            formError={formError}
            disabled={limitReached}
            onTitleChange={onTitleChange}
            onFileChange={onFileChange}
            onUpload={onUpload}
          />
        </div>

        <MedicalRecordModal
          record={selected}
          config={config}
          onClose={onClose}
          onDelete={(id) => setDeleteTargetId(id)}
        />

        <ConfirmDeleteModal
          open={Boolean(deleteTargetId)}
          title={`Delete ${config.singular}?`}
          message={`Are you really sure you want to delete this ${config.singular}? This action cannot be undone.`}
          confirmLabel="Delete"
          loading={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTargetId(null)}
        />
      </main>
    </PageTransition>
  );
}
