// client/src/components/medical-record/MedicalRecordPage.jsx

// Provides the redesigned medical record gallery, search, and upload layout.
// Connects record cards, upload controls, animated detail modal, and delete confirmation.

import { useMemo, useState } from "react";
import { FileImage, FileText, Search } from "lucide-react";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const hasRecords = records.length > 0;

  // Filters records by title or AI summary text.
  const filteredRecords = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return records;
    }

    return records.filter((record) => {
      const haystack = `${record.title || ""} ${record.aiSummary || ""}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [records, searchQuery]);

  // Confirms and deletes the selected record.
  async function handleConfirmDelete() {
    if (!deleteTargetId) {
      return;
    }

    setDeleting(true);
    try {
      await onDelete(deleteTargetId);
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

                <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted)]">
                  {records.length}
                  {maxRecords ? `/${maxRecords}` : ""} saved
                </span>
              </div>

              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {config.pageDescription}
              </p>
            </div>
          </div>

          {hasRecords && (
            <div className="relative w-full sm:w-64">
              <Search
                size={15}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-muted)]"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={`Search ${config.plural}...`}
                aria-label={`Search ${config.plural}`}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] py-2 pr-3 pl-9 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]"
              />
            </div>
          )}
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_0.9fr]">
          <section>
            {hasRecords ? (
              filteredRecords.length === 0 ? (
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
                  <p className="text-sm font-medium text-[var(--color-heading)]">
                    No matching {config.plural} found
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">
                    Try a different keyword or clear your search.
                  </p>
                </div>
              ) : (
                <StaggerList className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredRecords.map((record) => (
                    <StaggerItem key={record._id} className="h-full">
                      <MedicalRecordCard
                        record={record}
                        onOpen={onOpen}
                        onDelete={(id) => setDeleteTargetId(id)}
                      />
                    </StaggerItem>
                  ))}
                </StaggerList>
              )
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-16 text-center">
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
