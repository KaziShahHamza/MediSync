// client/src/components/blood/blood-request/BloodRequestLocation.jsx

// Renders compact district, upazila, and hospital fields in Light/Dark mode.
// Resolves available hospitals from the selected Bangladesh district.

import { MapPin } from "lucide-react";

import { districtsData } from "../../../data/districtsData";
import hospitalsData from "../../../data/hospitalsData";

const OTHER_HOSPITAL = "__other__";

export default function BloodRequestLocation({
  requestForm,
  requestUpazilas,
  hospitalSelectValue,
  onRequestChange,
  onHospitalChange,
}) {
  const selectedHospitalList = hospitalsData[requestForm.district] || [];

  return (
    <div className="mt-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]/50 p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <MapPin size={16} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--color-heading)]">
            Location & Hospital
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Where should donors go?
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="request-district"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              District{" "}
              <span className="font-normal text-[var(--color-muted)]">
                (required)
              </span>
            </label>

            <select
              id="request-district"
              name="district"
              value={requestForm.district}
              onChange={onRequestChange}
              className="input py-2 text-sm"
              required
            >
              <option value="">Select district</option>

              {districtsData.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="request-upazila"
              className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
            >
              Upazila{" "}
              <span className="font-normal text-[var(--color-muted)]">
                (required)
              </span>
            </label>

            <select
              id="request-upazila"
              name="upazila"
              value={requestForm.upazila}
              onChange={onRequestChange}
              disabled={!requestForm.district}
              className="input py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              required
            >
              <option value="">
                {requestForm.district
                  ? "Select upazila"
                  : "Select district first"}
              </option>

              {requestUpazilas.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="hospital"
            className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
          >
            Hospital
          </label>

          <select
            id="hospital"
            value={hospitalSelectValue}
            onChange={onHospitalChange}
            disabled={!requestForm.district}
            className="input py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">
              {requestForm.district
                ? "Select hospital"
                : "Select district first"}
            </option>

            {selectedHospitalList.map((hospital) => (
              <option key={hospital.name} value={hospital.name}>
                {hospital.name}
              </option>
            ))}

            <option value={OTHER_HOSPITAL}>Other / Hospital not listed</option>
          </select>
        </div>

        {hospitalSelectValue === OTHER_HOSPITAL && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="hospital-name"
                className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
              >
                Hospital Name
              </label>

              <input
                id="hospital-name"
                name="hospitalName"
                type="text"
                value={requestForm.hospitalName}
                onChange={onRequestChange}
                className="input py-2 text-sm"
                placeholder="Enter hospital name"
                maxLength="200"
              />
            </div>

            <div>
              <label
                htmlFor="hospital-address"
                className="mb-1 block text-xs font-medium text-[var(--color-secondary)]"
              >
                Hospital Address
              </label>

              <input
                id="hospital-address"
                name="hospitalAddress"
                type="text"
                value={requestForm.hospitalAddress}
                onChange={onRequestChange}
                className="input py-2 text-sm"
                placeholder="Enter hospital address"
                maxLength="500"
              />
            </div>
          </div>
        )}

        {hospitalSelectValue !== OTHER_HOSPITAL && requestForm.hospitalName && (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5">
            <p className="text-sm font-semibold text-[var(--color-heading)]">
              {requestForm.hospitalName}
            </p>

            <p className="mt-0.5 text-xs text-[var(--color-muted)]">
              {requestForm.hospitalAddress}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
