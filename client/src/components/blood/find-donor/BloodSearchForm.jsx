// client/src/components/blood/find-donor/BloodSearchForm.jsx

// Renders the compact donor search filter bar in Light/Dark mode.
// Supports blood group, district, upazila, and travel compensation filtering.

import { RotateCcw, Search } from "lucide-react";

import { BLOOD_GROUPS } from "../../../utils/blood/bloodRequestHelpers";
import { districtsData } from "../../../data/districtsData";

export default function BloodSearchForm({
  bloodGroup,
  setBloodGroup,
  district,
  setDistrict,
  upazila,
  setUpazila,
  compensation,
  setCompensation,
  upazilas,
  loading,
  onSearch,
  onReset,
}) {
  return (
    <section className="glass-surface rounded-2xl p-3 sm:p-3.5">
      <form
        onSubmit={onSearch}
        className="flex flex-col gap-2.5 lg:flex-row lg:items-end"
      >
        <div className="grid grid-cols-2 gap-2 lg:flex-1 lg:grid-cols-4 lg:gap-2.5">
          <div>
            <label
              htmlFor="blood-group"
              className="mb-1 block text-[11px] font-medium text-[var(--color-muted)]"
            >
              Blood Group
            </label>

            <select
              id="blood-group"
              value={bloodGroup}
              onChange={(event) => setBloodGroup(event.target.value)}
              className="w-full rounded-xl border border-[var(--color-border-strong)] !bg-white/55 !px-3 !py-2 text-xs text-[var(--color-text)] backdrop-blur-md backdrop-saturate-150 dark:!bg-slate-900/50"
            >
              <option value="">All blood groups</option>

              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="district"
              className="mb-1 block text-[11px] font-medium text-[var(--color-muted)]"
            >
              District
            </label>

            <select
              id="district"
              value={district}
              onChange={(event) => setDistrict(event.target.value)}
              className="w-full rounded-xl border border-[var(--color-border-strong)] !bg-white/55 !px-3 !py-2 text-xs text-[var(--color-text)] backdrop-blur-md backdrop-saturate-150 dark:!bg-slate-900/50"
            >
              <option value="">All districts</option>

              {districtsData.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="upazila"
              className="mb-1 block text-[11px] font-medium text-[var(--color-muted)]"
            >
              Upazila
            </label>

            <select
              id="upazila"
              value={upazila}
              onChange={(event) => setUpazila(event.target.value)}
              disabled={!district}
              className="w-full rounded-xl border border-[var(--color-border-strong)] !bg-white/55 !px-3 !py-2 text-xs text-[var(--color-text)] backdrop-blur-md backdrop-saturate-150 disabled:cursor-not-allowed disabled:opacity-50 dark:!bg-slate-900/50"
            >
              <option value="">
                {district ? "All upazilas" : "Select district first"}
              </option>

              {upazilas.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="compensation"
              className="mb-1 block text-[11px] font-medium text-[var(--color-muted)]"
            >
              Travel cost? (সম্মানী)
            </label>

            <select
              id="compensation"
              value={compensation}
              onChange={(event) => setCompensation(event.target.value)}
              className="w-full rounded-xl border border-[var(--color-border-strong)] !bg-white/55 !px-3 !py-2 text-xs text-[var(--color-text)] backdrop-blur-md backdrop-saturate-150 dark:!bg-slate-900/50"
            >
              <option value="">Any</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-gradient-to-r from-[#F43F5E]/85 to-[#E11D48]/85 px-3.5 text-xs font-semibold whitespace-nowrap text-white shadow-[0_6px_18px_rgba(244,63,94,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#E11D48]/95 hover:to-[#BE123C]/95 hover:shadow-[0_10px_24px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 lg:flex-initial"
          >
            <Search size={14} />
            {loading ? "Searching..." : "Find Donors"}
          </button>

          <button
            type="button"
            onClick={onReset}
            disabled={loading}
            className="glass-surface inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium whitespace-nowrap text-[var(--color-text)] transition hover:!border-[var(--color-border-accent)] disabled:opacity-50"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}
