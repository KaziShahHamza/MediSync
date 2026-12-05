// server/constants/validationLimits.js

// Central numeric, length, and format limits shared by all Zod request schemas.
// Mirrored by client/src/constants/validationLimits.js — keep both files in sync.
// Changing a value here tightens or loosens what the API accepts for every form.

export const LIMITS = {
  medicine: {
    price: { min: 0.01, max: 20000, decimals: 2 },
    piecesPerStrip: { min: 1, max: 100 },
    unitsPerMonth: { min: 1, max: 1000 },
    dosageQuantity: { min: 1, max: 10 },
    nameMax: 120,
    imageUrlMax: 2048,
  },
  doctor: {
    visitFee: { min: 0, max: 100000 },
  },
  profile: {
    heightFeet: { min: 1, max: 9 },
    heightInches: { min: 0, max: 11 },
  },
};

// Bangladeshi mobile numbers: 11 digits starting with 013–019.
export const BD_PHONE_REGEX = /^01[3-9]\d{8}$/;

// Chamber visiting days, matching client/src/data/doctor/doctorData.js.
export const WEEK_DAYS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];
