// server/constants/locations.js

// Loads the Bangladesh district → upazila list used to validate dropdown-only location fields.
// data/districtsData.json is a copy of client/src/data/districtsData.js — keep both in sync.

import { readFileSync } from "node:fs";

const districtsData = JSON.parse(
  readFileSync(new URL("../data/districtsData.json", import.meta.url), "utf8"),
);

// Fast lookup: district name → Set of its upazila names.
const UPAZILAS_BY_DISTRICT = new Map(
  districtsData.map(({ name, upazilas }) => [name, new Set(upazilas)]),
);

export const DISTRICTS = [...UPAZILAS_BY_DISTRICT.keys()];

export function isValidDistrict(district) {
  return UPAZILAS_BY_DISTRICT.has(district);
}

export function isValidUpazila(district, upazila) {
  return UPAZILAS_BY_DISTRICT.get(district)?.has(upazila) ?? false;
}
