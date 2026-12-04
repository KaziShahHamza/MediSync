// client/src/pages/BloodRequest.jsx

// Renders the compact blood request board with Warm Coral urgent accents.
// Connects blood request state, animated modals, and management actions.

import { useState } from "react";
import { Droplets, Plus } from "lucide-react";

import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import BloodRequestList from "../components/blood/blood-request/BloodRequestList";
import BloodRequestModal from "../components/blood/blood-request/BloodRequestModal";
import ManagementTokenModal from "../components/blood/blood-request/ManagementTokenModal";
import { PageTransition } from "../components/motion/MotionPrimitives";

import useBloodRequests from "../hooks/blood-request/useBloodRequests";
import { getManagementToken } from "../utils/blood/bloodRequestStorage";

export default function BloodRequest() {
  const {
    user,
    bloodRequests,
    requestsLoading,
    requestsError,
    requestForm,
    handleRequestChange,
    requestUpazilas,
    hospitalSelectValue,
    handleHospitalChange,
    requestModalOpen,
    openRequestModal,
    closeRequestModal,
    requestSubmitting,
    requestError,
    requestSuccess,
    submitBloodRequest,
    editingRequest,
    handleEditRequest,
    handleDeleteRequest,
    managementToken,
    copied,
    copyManagementToken,
    managementTokenModalOpen,
    managementTokenRequest,
    managementTokenAction,
    managementTokenSubmitting,
    managementTokenError,
    handleManagementTokenSubmit,
    closeManagementTokenModal,
    currentPage,
    totalPages,
    totalRequests,
    handlePageChange,
  } = useBloodRequests();

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Opens confirmation modal when authorized, or token modal for guests.
  function requestDelete(request) {
    const isOwner = Boolean(user && request.isOwner);
    const hasToken = Boolean(!user && getManagementToken(request.id));

    if (!isOwner && !hasToken) {
      handleDeleteRequest(request);
      return;
    }

    setDeleteTarget(request);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await handleDeleteRequest(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <PageTransition>
      <main className="container space-y-5 py-6">
        {/* Compact page header with inline Warm Coral Post Blood Request CTA. */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F43F5E] to-[#FB7185] text-white shadow-sm">
              <Droplets size={21} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--color-heading)]">
                Blood Requests
              </h1>

              <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                Post an urgent blood requirement or respond to active requests
                near you. No account required.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openRequestModal}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#F43F5E]/85 to-[#E11D48]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(244,63,94,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#E11D48]/95 hover:to-[#BE123C]/95 hover:shadow-[0_10px_24px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
          >
            <Plus size={17} />
            Post Blood Request
          </button>
        </header>

        {requestsError && (
          <div className="rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-4 py-3 text-sm text-[var(--color-danger)]">
            {requestsError}
          </div>
        )}

        <BloodRequestList
          requests={bloodRequests}
          loading={requestsLoading}
          onEdit={handleEditRequest}
          onDelete={requestDelete}
          user={user}
          onCreate={openRequestModal}
          currentPage={currentPage}
          totalPages={totalPages}
          totalRequests={totalRequests}
          onPageChange={handlePageChange}
        />

        <BloodRequestModal
          open={requestModalOpen}
          user={user}
          editingRequest={editingRequest}
          requestForm={requestForm}
          requestUpazilas={requestUpazilas}
          hospitalSelectValue={hospitalSelectValue}
          requestError={requestError}
          requestSuccess={requestSuccess}
          requestSubmitting={requestSubmitting}
          managementToken={managementToken}
          copied={copied}
          onRequestChange={handleRequestChange}
          onHospitalChange={handleHospitalChange}
          onSubmit={submitBloodRequest}
          onCopyToken={copyManagementToken}
          onClose={closeRequestModal}
        />

        <ManagementTokenModal
          open={managementTokenModalOpen}
          request={managementTokenRequest}
          action={managementTokenAction}
          submitting={managementTokenSubmitting}
          error={managementTokenError}
          onSubmit={handleManagementTokenSubmit}
          onClose={closeManagementTokenModal}
        />

        <ConfirmDeleteModal
          open={Boolean(deleteTarget)}
          title="Delete Blood Request?"
          message="Are you really sure you want to delete this blood request? This action cannot be undone."
          confirmLabel="Delete Request"
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      </main>
    </PageTransition>
  );
}
