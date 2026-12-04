// client/src/utils/settings/settingsForm.js

// Defines settings form state and transforms profile data to and from the form.
// Keeps form structure and API payload preparation separate from reusable helpers.

import { buildDonationDate } from "./settingsHelpers";
import { allergyOptions, illnessOptions } from "../../data/settingsData";

// Splits comma or newline separated custom entries into clean unique items.
function parseCustomEntries(text) {
  if (!text || typeof text !== "string") return [];

  const seen = new Set();

  return text
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter((item) => {
      if (!item || seen.has(item.toLowerCase())) return false;
      seen.add(item.toLowerCase());
      return true;
    });
}

// Separates saved comma-delimited allergies into predefined checkboxes and custom text.
function splitAllergies(rawAllergies) {
  const items = parseCustomEntries(rawAllergies);
  const selectedAllergies = [];
  const customAllergies = [];

  for (const item of items) {
    if (allergyOptions.includes(item)) {
      selectedAllergies.push(item);
    } else {
      customAllergies.push(item);
    }
  }

  return {
    selectedAllergies,
    hasOtherAllergy: customAllergies.length > 0,
    otherAllergies: customAllergies.join(", "),
  };
}

// Separates saved chronic illnesses into predefined checkboxes and custom text.
function splitIllnesses(rawIllnesses) {
  const items = Array.isArray(rawIllnesses) ? rawIllnesses : [];
  const chronicIllnesses = [];
  const customIllnesses = [];

  for (const item of items) {
    if (illnessOptions.includes(item)) {
      chronicIllnesses.push(item);
    } else if (typeof item === "string" && item.trim()) {
      customIllnesses.push(item.trim());
    }
  }

  return {
    chronicIllnesses,
    hasOtherIllness: customIllnesses.length > 0,
    otherIllnesses: customIllnesses.join(", "),
  };
}

export const createEmptyContact = () => ({
  relation: "",
  name: "",
  phone: "",
  email: "",
});

export const initialForm = {
  name: "",
  dob: "",
  gender: "",

  height: {
    feet: "",
    inches: "",
  },

  bloodGroup: "",

  location: {
    district: "",
    upazila: "",
    streetAddress: "",
  },

  allergies: "",
  selectedAllergies: [],
  hasOtherAllergy: false,
  otherAllergies: "",
  chronicIllnesses: [],
  hasOtherIllness: false,
  otherIllnesses: "",
  surgeries: "",
  surgeryList: [""],

  emergencyContacts: [],

  bloodDonorStatus: "",
  bloodDonationCompensation: "",

  lastBloodDonation: {
    month: "",
    year: "",
  },

  bloodDonationContactNumber: "",
};

// Maps profile and user information into the settings form structure.
export function createFormFromProfile(profile, userInfo) {
  let lastBloodDonation = {
    month: "",
    year: "",
  };

  if (profile?.lastBloodDonation) {
    const donationDate = new Date(profile.lastBloodDonation);

    if (!Number.isNaN(donationDate.getTime())) {
      lastBloodDonation = {
        month: String(donationDate.getUTCMonth() + 1),
        year: String(donationDate.getUTCFullYear()),
      };
    }
  }

  const allergyState = splitAllergies(profile?.allergies);
  const illnessState = splitIllnesses(profile?.chronicIllnesses);
  const parsedSurgeries = parseCustomEntries(profile?.surgeries).slice(0, 10);

  return {
    name: userInfo?.name || "",
    dob: profile?.dob ? new Date(profile.dob).toISOString().split("T")[0] : "",
    gender: profile?.gender || "",
    height: {
      feet: profile?.height?.feet ?? "",
      inches: profile?.height?.inches ?? "",
    },
    bloodGroup: profile?.bloodGroup || "",
    location: {
      district: profile?.location?.district || "",
      upazila: profile?.location?.upazila || "",
      streetAddress: profile?.location?.streetAddress || "",
    },
    allergies: profile?.allergies || "",
    selectedAllergies: allergyState.selectedAllergies,
    hasOtherAllergy: allergyState.hasOtherAllergy,
    otherAllergies: allergyState.otherAllergies,
    chronicIllnesses: illnessState.chronicIllnesses,
    hasOtherIllness: illnessState.hasOtherIllness,
    otherIllnesses: illnessState.otherIllnesses,
    surgeries: profile?.surgeries || "",
    surgeryList: parsedSurgeries.length ? parsedSurgeries : [""],
    emergencyContacts: Array.isArray(profile?.emergencyContacts)
      ? profile.emergencyContacts.map((contact) => ({
          relation: contact?.relation || "",
          name: contact?.name || "",
          phone: contact?.phone || "",
          email: contact?.email || "",
        }))
      : [],
    bloodDonorStatus: profile?.bloodDonorStatus || "",
    bloodDonationCompensation: profile?.bloodDonationCompensation || "",
    lastBloodDonation,
    bloodDonationContactNumber: profile?.bloodDonationContactNumber || "",
  };
}

// Converts settings form state into the profile API payload.
export function buildProfilePayload(form) {
  const emergencyContacts = Array.isArray(form?.emergencyContacts)
    ? form.emergencyContacts
    : [];

  const selectedIllnesses = Array.isArray(form?.chronicIllnesses)
    ? form.chronicIllnesses
    : [];
  const customIllnesses = form?.hasOtherIllness
    ? parseCustomEntries(form.otherIllnesses)
    : [];
  const chronicIllnesses = Array.from(
    new Set([...selectedIllnesses, ...customIllnesses]),
  );

  const selectedAllergies = Array.isArray(form?.selectedAllergies)
    ? form.selectedAllergies
    : [];
  const customAllergies = form?.hasOtherAllergy
    ? parseCustomEntries(form.otherAllergies)
    : [];
  const allergies = Array.from(
    new Set([...selectedAllergies, ...customAllergies]),
  ).join(", ");

  const surgeries = Array.isArray(form?.surgeryList)
    ? form.surgeryList
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 10)
        .join("\n")
    : (form?.surgeries || "").trim();

  return {
    name: form.name,

    dob: form.dob || null,

    gender: form.gender,

    height: {
      feet: form.height.feet === "" ? null : Number(form.height.feet),
      inches: form.height.inches === "" ? null : Number(form.height.inches),
    },

    bloodGroup: form.bloodGroup,

    allergies,

    chronicIllnesses,

    surgeries,

    emergencyContacts: emergencyContacts.map((contact) => ({
      relation: contact.relation.trim(),
      name: contact.name.trim(),
      phone: contact.phone.trim(),
      email: contact.email.trim(),
    })),

    bloodDonorStatus: form.bloodDonorStatus,

    bloodDonationCompensation: form.bloodDonationCompensation,

    lastBloodDonation: buildDonationDate(
      form.lastBloodDonation.month,
      form.lastBloodDonation.year,
    ),

    location: {
      district: form.location.district,
      upazila: form.location.upazila,
      streetAddress: form.location.streetAddress.trim(),
    },

    bloodDonationContactNumber: form.bloodDonationContactNumber.trim(),
  };
}
