// client/src/pages/BloodSearch.jsx

// Renders the compact blood donor search page with Warm Coral urgent accents.
// Connects donor search state, filters, pagination, and result components.

import { Droplets } from "lucide-react";

import BloodSearchForm from "../components/blood/find-donor/BloodSearchForm";
import DonorResults from "../components/blood/find-donor/DonorResults";
import { PageTransition } from "../components/motion/MotionPrimitives";

import useBloodSearch from "../hooks/useBloodSearch";

export default function BloodSearch() {
  const {
    bloodGroup,
    setBloodGroup,
    district,
    setDistrict,
    upazila,
    setUpazila,
    compensation,
    setCompensation,
    donors,
    totalDonors,
    loading,
    searched,
    error,
    upazilas,
    currentPage,
    totalPages,
    handleSearch,
    handleReset,
    handlePageChange,
  } = useBloodSearch();

  return (
    <PageTransition>
      <main className="container space-y-5 py-6">
        {/* Compact page header with Warm Coral blood-drop badge. */}
        <header className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F43F5E] to-[#FB7185] text-white shadow-sm">
            <Droplets size={21} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--color-heading)]">
              Blood Search
            </h1>

            <p className="mt-0.5 text-sm text-[var(--color-muted)]">
              Find available blood donors quickly by blood group and location.
            </p>
          </div>
        </header>

        {/* Compact donor search filters and actions. */}
        <BloodSearchForm
          bloodGroup={bloodGroup}
          setBloodGroup={setBloodGroup}
          district={district}
          setDistrict={setDistrict}
          upazila={upazila}
          setUpazila={setUpazila}
          compensation={compensation}
          setCompensation={setCompensation}
          upazilas={upazilas}
          loading={loading}
          onSearch={handleSearch}
          onReset={handleReset}
        />

        {/* Displays search errors. */}
        {error && (
          <div className="rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-4 py-3 text-sm text-[var(--color-danger)]">
            {error}
          </div>
        )}

        {/* Displays compact matching donor results and pagination. */}
        <DonorResults
          donors={donors}
          totalDonors={totalDonors}
          searched={searched}
          loading={loading}
          error={error}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
    </PageTransition>
  );
}
