// client/src/components/export/HealthReportSheet.jsx

// Renders the strictly 1-page A4 clinical health summary for doctor review.
// Displays demographics, vitals, structured lists for illnesses, allergies, and surgeries, and active medications.

import {
  calculateAge,
  formatDosagePattern,
  formatHeight,
  formatMedicineType,
  formatMonthYear,
  formatReportDate,
} from "../../utils/export/healthReportFormatters";

const MAX_VISIBLE_MEDICINES = 9;

// Splits comma or newline delimited medical history text into clean list items.
function parseTextList(value) {
  if (!value || typeof value !== "string") return [];
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function HealthReportSheet({ report }) {
  const patient = report?.patient || {};
  const vitals = report?.vitals || {};
  const medicines = Array.isArray(report?.medicines) ? report.medicines : [];

  const age = calculateAge(patient.dob);
  const ageLabel = age != null ? `${age} yrs` : "Not recorded";

  const sexLabel = patient.sex || patient.gender || "Not specified";
  const chronicList = Array.isArray(patient.chronicIllnesses)
    ? patient.chronicIllnesses
    : [];
  const allergyList = parseTextList(patient.allergies);
  const surgeryList = parseTextList(patient.surgeries);

  const visibleMedicines = medicines.slice(0, MAX_VISIBLE_MEDICINES);
  const hiddenMedicinesCount = Math.max(
    0,
    medicines.length - MAX_VISIBLE_MEDICINES,
  );

  const glucoseItems = [
    vitals.diabetes?.fasting && {
      label: "Fasting",
      value: `${vitals.diabetes.fasting.glucose} mmol/L`,
    },
    vitals.diabetes?.postMeal && {
      label: "Post-Meal",
      value: `${vitals.diabetes.postMeal.glucose} mmol/L`,
    },
    vitals.diabetes?.random && {
      label: "Random",
      value: `${vitals.diabetes.random.glucose} mmol/L`,
    },
  ].filter(Boolean);

  return (
    <article
      className="a4-sheet relative flex flex-col justify-between"
      style={{ padding: "11mm 13mm 9mm 13mm" }}
      aria-label="MediSync 1-Page Clinical Health Report"
    >
      {/* Top clinical accent bar */}
      <div
        className="absolute inset-x-0 top-0 h-[5px]"
        style={{
          background: "linear-gradient(90deg, #2563EB 0%, #0EA5E9 100%)",
        }}
      />

      <div className="flex flex-col gap-[5mm]">
        {/* Header */}
        <header className="flex items-end justify-between border-b border-slate-200 pb-[3mm]">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[21px] font-extrabold tracking-tight text-[#2563EB]">
                MediSync
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-slate-600">
                Clinical Brief
              </span>
            </div>
            <h1 className="mt-0.5 text-[14.5px] font-bold tracking-tight text-slate-900">
              Patient Health Summary for Physician Review
            </h1>
          </div>

          <div className="text-right text-[10.5px] leading-snug text-slate-600">
            <p className="font-semibold text-slate-800">
              Generated: {formatReportDate(report?.generatedAt)}
            </p>
            <p className="text-slate-500">Single-Page Clinical Summary</p>
          </div>
        </header>

        {/* Patient Demographics Strip */}
        <section className="rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="grid flex-1 grid-cols-5 gap-x-4 text-[11.5px]">
              <div className="col-span-2">
                <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                  Patient Name
                </span>
                <span className="text-[14px] font-bold text-slate-900">
                  {patient.name || "Unnamed Patient"}
                </span>
              </div>

              <div>
                <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                  Age
                </span>
                <span className="text-[12.5px] font-semibold text-slate-800">
                  {ageLabel}
                </span>
              </div>

              <div>
                <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                  Sex
                </span>
                <span className="text-[12.5px] font-semibold text-slate-800">
                  {sexLabel}
                </span>
              </div>

              <div>
                <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                  Height
                </span>
                <span className="text-[12.5px] font-semibold text-slate-800">
                  {formatHeight(patient.height)}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center justify-center rounded-lg border border-rose-200 bg-rose-50 px-4 py-1.5 text-center">
              <span className="text-[8.5px] font-bold uppercase tracking-wider text-rose-600">
                Blood Group
              </span>
              <span className="text-[21px] font-extrabold leading-tight text-[#F43F5E]">
                {patient.bloodGroup || "N/A"}
              </span>
            </div>
          </div>
        </section>

        {/* Latest Vitals & Body Metrics */}
        <section>
          <h2 className="mb-2 text-[10.5px] font-bold uppercase tracking-wider text-[#2563EB]">
            Latest Recorded Vitals
          </h2>
          <div className="grid grid-cols-4 gap-2.5">
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                Blood Pressure
              </span>
              <p className="mt-0.5 text-[15px] font-extrabold text-slate-900">
                {vitals.bloodPressure
                  ? `${vitals.bloodPressure.high}/${vitals.bloodPressure.low}`
                  : "—"}
                <span className="ml-1 text-[10px] font-medium text-slate-500">
                  mmHg
                </span>
              </p>
              <span className="block text-[9px] text-slate-400">
                {vitals.bloodPressure
                  ? formatReportDate(vitals.bloodPressure.date)
                  : "No reading"}
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                Blood Glucose
              </span>
              {glucoseItems.length > 0 ? (
                <div className="mt-0.5 space-y-0.5">
                  {glucoseItems.slice(0, 2).map((item) => (
                    <p
                      key={item.label}
                      className="flex items-baseline justify-between text-[10.5px] leading-tight"
                    >
                      <span className="text-slate-500">{item.label}:</span>
                      <span className="font-bold text-slate-900">
                        {item.value}
                      </span>
                    </p>
                  ))}
                </div>
              ) : (
                <>
                  <p className="mt-0.5 text-[15px] font-extrabold text-slate-900">
                    —
                  </p>
                  <span className="block text-[9px] text-slate-400">
                    No reading
                  </span>
                </>
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                Body Weight
              </span>
              <p className="mt-0.5 text-[15px] font-extrabold text-slate-900">
                {vitals.weight ? vitals.weight.value : "—"}
                <span className="ml-1 text-[10px] font-medium text-slate-500">
                  kg
                </span>
              </p>
              <span className="block text-[9px] text-slate-400">
                {vitals.weight
                  ? formatReportDate(vitals.weight.date)
                  : "No reading"}
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                BMI Index
              </span>
              <p className="mt-0.5 text-[15px] font-extrabold text-slate-900">
                {vitals.bmi ? vitals.bmi.value : "—"}
              </p>
              <span className="block truncate text-[9px] font-medium text-slate-500">
                {vitals.bmi ? vitals.bmi.category : "Height/weight needed"}
              </span>
            </div>
          </div>
        </section>

        {/* Illnesses (structured list) */}
        <section className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <h2 className="text-[10.5px] font-bold uppercase tracking-wider text-[#2563EB]">
            Illnesses
          </h2>
          {chronicList.length > 0 ? (
            <ul className="mt-1.5 grid list-disc grid-cols-2 gap-x-6 gap-y-1 pl-4 text-[11.5px] leading-snug text-slate-800">
              {chronicList.map((illness) => (
                <li key={illness}>{illness}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[11.5px] text-slate-500">
              No illnesses reported.
            </p>
          )}
        </section>

        {/* Allergies (structured list matching Illnesses) */}
        <section className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <h2 className="text-[10.5px] font-bold uppercase tracking-wider text-[#F43F5E]">
            Allergies
          </h2>
          {allergyList.length > 0 ? (
            <ul className="mt-1.5 grid list-disc grid-cols-2 gap-x-6 gap-y-1 pl-4 text-[11.5px] leading-snug text-slate-800">
              {allergyList.map((allergy, index) => (
                <li key={`${allergy}-${index}`}>{allergy}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[11.5px] text-slate-500">
              No allergies reported.
            </p>
          )}
        </section>

        {/* Past Surgeries (structured list matching Illnesses) */}
        <section className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <h2 className="text-[10.5px] font-bold uppercase tracking-wider text-[#2563EB]">
            Past Surgeries
          </h2>
          {surgeryList.length > 0 ? (
            <ul className="mt-1.5 grid list-disc grid-cols-2 gap-x-6 gap-y-1 pl-4 text-[11.5px] leading-snug text-slate-800">
              {surgeryList.map((surgery, index) => (
                <li key={`${surgery}-${index}`}>{surgery}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[11.5px] text-slate-500">
              No past surgeries reported.
            </p>
          )}
        </section>

        {/* Active Medications Table */}
        <section>
          <div className="mb-1.5 flex items-baseline justify-between">
            <h2 className="text-[10.5px] font-bold uppercase tracking-wider text-[#2563EB]">
              Active Medications ({medicines.length})
            </h2>
            <span className="text-[9px] text-slate-400">
              Dose Format: Morning - Noon - Night
            </span>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full border-collapse text-left text-[11px]">
              <thead>
                <tr className="bg-slate-100 text-[9.5px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="px-3 py-2">Medicine Name</th>
                  <th className="px-3 py-2">Form</th>
                  <th className="px-3 py-2">Daily Schedule</th>
                  <th className="px-3 py-2 text-right">Started</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleMedicines.length > 0 ? (
                  visibleMedicines.map((med) => (
                    <tr key={med.id} className="bg-white">
                      <td className="px-3 py-1.5 font-semibold text-slate-900">
                        {med.name}
                      </td>
                      <td className="px-3 py-1.5 text-slate-600">
                        {formatMedicineType(med.type)}
                      </td>
                      <td className="px-3 py-1.5 font-mono text-[10.5px] font-semibold text-slate-800">
                        {formatDosagePattern(med.dosage)}
                      </td>
                      <td className="px-3 py-1.5 text-right text-slate-600">
                        {formatMonthYear(med.startDate)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-3 py-3 text-center text-slate-500"
                    >
                      No active medications recorded.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {hiddenMedicinesCount > 0 && (
              <div className="border-t border-slate-100 bg-slate-50 px-3 py-1.5 text-[9.5px] font-medium text-slate-500">
                + {hiddenMedicinesCount} additional active medication(s) in
                MediSync records.
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Footer pinned to bottom of single A4 page */}
      <footer className="flex items-center justify-between border-t border-slate-200 pt-2 text-[9.5px] text-slate-500">
        <span>
          MediSync Personal Health Dashboard · Patient-provided summary for
          clinical consultation
        </span>
        <span className="font-semibold text-slate-700">Page 1 of 1</span>
      </footer>
    </article>
  );
}
