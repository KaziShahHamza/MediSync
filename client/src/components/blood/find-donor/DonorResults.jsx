// client/src/components/blood/find-donor/DonorResults.jsx

// Renders compact paginated donor search results in Light/Dark mode.
// Handles populated results, compact pagination controls, and the no-match state.

import { ChevronLeft, ChevronRight, Droplets } from "lucide-react";

import DonorResultItem from "./DonorResultItem";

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

export default function DonorResults({
  donors,
  totalDonors,
  searched,
  loading,
  error,
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (!searched || loading || error) {
    return null;
  }

  const paginationItems = getPaginationItems(currentPage, totalPages);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[var(--color-heading)]">
          Available Donors
        </h2>

        <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-muted)]">
          {totalDonors} donor{totalDonors !== 1 ? "s" : ""} found
        </span>
      </div>

      {totalDonors > 0 ? (
        <>
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
            <div className="hidden border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-2.5 md:grid md:grid-cols-[1fr_1.4fr_1.6fr_auto] md:items-center md:gap-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Blood Group
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                District
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Upazila
              </p>
              <p className="text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Contact
              </p>
            </div>

            <div className="divide-y divide-[var(--color-border)]">
              {donors.map((donor, index) => (
                <DonorResultItem
                  key={`${donor.bloodGroup}-${donor.district}-${donor.upazila}-${index}`}
                  donor={donor}
                />
              ))}
            </div>
          </div>

          {totalPages > 1 && (
            <nav
              className="flex flex-wrap items-center justify-center gap-1.5 pt-2"
              aria-label="Donor results pagination"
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
            No matching donors found
          </h3>

          <p className="mx-auto mt-1 max-w-sm text-sm text-[var(--color-muted)]">
            Try broadening your district, upazila, or compensation filters.
          </p>
        </div>
      )}
    </section>
  );
}
