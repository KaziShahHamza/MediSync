// client/src/constants/validationLimits.js

// Central numeric, length, and format limits mirrored from server/constants/validationLimits.js.
// Keeps client input guards and inline form validators aligned with the server Zod schemas.

export const LIMITS = {
  medicine: {
    price: { min: 0.01, max: 20000, decimals: 2 },
    piecesPerStrip: { min: 1, max: 100, decimals: 0 },
    unitsPerMonth: { min: 1, max: 1000, decimals: 0 },
    dosageQuantity: { min: 1, max: 10, decimals: 0 },
    nameMax: 120,
    imageUrlMax: 2048,
  },
  doctor: {
    visitFee: { min: 0, max: 100000, decimals: 0 },
  },
  profile: {
    heightFeet: { min: 1, max: 9, decimals: 0 },
    heightInches: { min: 0, max: 11, decimals: 0 },
  },
  health: {
    systolic: { min: 20, max: 350, decimals: 0 },
    diastolic: { min: 10, max: 250, decimals: 0 },
    glucose: { min: 0.5, max: 60, decimals: 2 },
    weight: { min: 1, max: 500, decimals: 2 },
  },
  blood: {
    bagsNeeded: { min: 1, max: 20, decimals: 0 },
  },
};

// Bangladeshi mobile numbers: 11 digits starting with 013–019.
export const BD_PHONE_REGEX = /^01[3-9]\d{8}$/;
