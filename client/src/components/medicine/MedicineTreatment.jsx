// client/src/components/medicine/MedicineTreatment.jsx

// Handles medicine treatment dates and active treatment status in Light/Dark mode.
// Provides month and year controls for treatment duration.

import { CalendarDays } from "lucide-react";

import { MEDICINE_MONTHS } from "../../data/medicineOptions";

export default function MedicineTreatment({
  startMonth,
  setStartMonth,
  startYear,
  setStartYear,
  endMonth,
  setEndMonth,
  endYear,
  setEndYear,
  isActive,
  setIsActive,
  yearOptions,
}) {
  // Updates the start year and clears an invalid end year.
  const handleStartYearChange = (event) => {
    const value = event.target.value;

    setStartYear(value);

    if (endYear && value && Number(endYear) < Number(value)) {
      setEndMonth("");
      setEndYear("");
    }
  };

  return (
    <section className="space-y-4">
      <div>
        <div className="flex items-center gap-2">
          <CalendarDays size={17} className="text-[var(--color-primary)]" />

          <h3 className="text-sm font-semibold text-[var(--color-heading)]">
            Treatment period
          </h3>
        </div>

        <p className="mt-0.5 text-xs text-[var(--color-muted)]">
          Set when the medicine treatment started and whether you are still
          taking it.
        </p>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-[var(--color-heading)]">
          Treatment started
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={startMonth}
            onChange={(event) => setStartMonth(event.target.value)}
            className="input w-full"
            aria-label="Treatment start month"
          >
            <option value="">Select month</option>

            {MEDICINE_MONTHS.map((month) => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>

          <select
            value={startYear}
            onChange={handleStartYearChange}
            className="input w-full"
            aria-label="Treatment start year"
          >
            <option value="">Select year</option>

            {yearOptions.start.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
          className="h-4 w-4 rounded border-[var(--color-border-strong)] accent-[var(--color-primary)]"
        />

        <div>
          <p className="text-sm font-medium text-[var(--color-heading)]">
            I am currently taking this medicine
          </p>

          <p className="mt-0.5 text-xs text-[var(--color-muted)]">
            Uncheck this to mark it as a past medicine.
          </p>
        </div>
      </label>

      {!isActive && (
        <div>
          <p className="mb-2 text-sm font-medium text-[var(--color-heading)]">
            Treatment ended
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={endMonth}
              onChange={(event) => setEndMonth(event.target.value)}
              className="input w-full"
              aria-label="Treatment end month"
            >
              <option value="">Select month</option>

              {MEDICINE_MONTHS.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>

            <select
              value={endYear}
              onChange={(event) => setEndYear(event.target.value)}
              className="input w-full"
              aria-label="Treatment end year"
            >
              <option value="">Select year</option>

              {yearOptions.end.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  );
}
