// client/src/components/blood/blood-request/BloodRequestList.jsx

// Renders the compact active blood request table and pagination in Light/Dark mode.
// Handles loading, populated, empty, and paginated request views.

import { ChevronLeft, ChevronRight, Droplets, Plus } from "lucide-react";

import BloodRequestItem from "./BloodRequestItem";

// Builds a compact list of page numbers and ellipsis markers.
function getPaginationItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];

  if (currentPage <= 4) {
    pages.push(2, 3, 4, 5, "ellipsis-right", totalPages);
    return pages;
  }

  if (currentPage >= totalPages - 3) {
    pages.push(
      "ellipsis-left",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    );
    return pages;
  }

  pages.push(
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  );
  return pages;
}

export default function BloodRequestList({
  requests,
  loading,
  onEdit,
  onDelete,
  user,
  onCreate,
  currentPage = 1,
  totalPages = 1,
  totalRequests = 0,
  onPageChange,
}) {
  const paginationItems = getPaginationItems(currentPage, totalPages);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[var(--color-heading)]">
          Active Requests
        </h2>

        <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted)]">
          {requests.length} active
        </span>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            Loading blood requests...
          </p>
        </div>
      ) : requests.length > 0 ? (
        <>
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
            <div className="hidden border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-2.5 lg:grid lg:grid-cols-[0.95fr_1.15fr_1.3fr_1.7fr_1fr_auto] lg:items-center lg:gap-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Blood
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Bags
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Location
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Hospital
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Posted
              </p>
              <p className="text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Contact
              </p>
            </div>

            <div className="divide-y divide-[var(--color-border)]">
              {requests.map((request) => (
                <BloodRequestItem
                  key={request.id}
                  request={request}
                  user={user}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>

          {totalRequests > 0 && totalPages > 1 && (
            <nav
              className="flex flex-wrap items-center justify-center gap-1.5 pt-2"
              aria-label="Blood request pagination"
            >
              <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)] disabled:opacity-40"
                aria-label="Go to previous page"
              >
                <ChevronLeft size={15} />
                <span className="hidden sm:inline">Previous</span>
              </button>

              {paginationItems.map((item, index) => {
                if (typeof item === "string") {
                  return (
                    <span
                      key={`${item}-${index}`}
                      className="px-2 text-xs text-[var(--color-muted)]"
                      aria-hidden="true"
                    >
                      ...
                    </span>
                  );
                }

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onPageChange(item)}
                    aria-current={currentPage === item ? "page" : undefined}
                    aria-label={`Go to page ${item}`}
                    className={`min-w-8 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                      currentPage === item
                        ? "bg-[var(--color-danger)] text-white shadow-xs"
                        : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)] disabled:opacity-40"
                aria-label="Go to next page"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight size={15} />
              </button>
            </nav>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
            <Droplets size={22} />
          </div>

          <h3 className="mt-3 text-base font-semibold text-[var(--color-heading)]">
            No active blood requests
          </h3>

          <p className="mx-auto mt-1 max-w-sm text-sm text-[var(--color-muted)]">
            Be the first to post a blood requirement so nearby donors can reach
            out.
          </p>

          {onCreate && (
            <button
              type="button"
              onClick={onCreate}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#F43F5E]/85 to-[#E11D48]/85 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(244,63,94,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#E11D48]/95 hover:to-[#BE123C]/95 hover:shadow-[0_10px_24px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
            >
              <Plus size={16} />
              Post Blood Request
            </button>
          )}
        </div>
      )}
    </section>
  );
}
