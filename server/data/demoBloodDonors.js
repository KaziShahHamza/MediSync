// server/data/demoBloodDonors.js

// Defines 36 realistic demo blood donor profiles across all blood groups.
// Used by the demo seed script to populate the Blood Search and Request UI.

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

const LOCATIONS = [
  { division: "Dhaka", district: "Dhaka", upazila: "Dhanmondi" },
  { division: "Dhaka", district: "Dhaka", upazila: "Mirpur" },
  { division: "Dhaka", district: "Dhaka", upazila: "Uttara" },
  { division: "Dhaka", district: "Gazipur", upazila: "Gazipur Sadar" },
  { division: "Chattogram", district: "Chattogram", upazila: "Panchlaish" },
  { division: "Sylhet", district: "Sylhet", upazila: "Sylhet Sadar" },
  { division: "Rajshahi", district: "Rajshahi", upazila: "Boalia" },
  { division: "Khulna", district: "Khulna", upazila: "Sonadanga" },
  { division: "Barishal", district: "Barishal", upazila: "Barishal Sadar" },
  { division: "Rangpur", district: "Rangpur", upazila: "Rangpur Sadar" },
];

const FIRST_NAMES = [
  "Arif", "Nusrat", "Sajid", "Farhana", "Tanvir", "Maliha",
  "Rashed", "Tasnim", "Imran", "Sadia", "Nayeem", "Fariha",
  "Kamrul", "Jannat", "Shafiq", "humayra", "Mahmud", "Lamia",
];

const LAST_NAMES = [
  "Hasan", "Rahman", "Ahmed", "Islam", "Chowdhury", "Karim",
  "Sarkar", "Hossain", "Akter", "Khan", "Siddiqui", "Mahmood",
];

export const DEMO_BLOOD_DONORS = Array.from({ length: 36 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  const first = FIRST_NAMES[idx % FIRST_NAMES.length];
  const last = LAST_NAMES[(idx * 3) % LAST_NAMES.length];
  const bloodGroup = BLOOD_GROUPS[idx % BLOOD_GROUPS.length];
  const location = LOCATIONS[idx % LOCATIONS.length];
  const gender = idx % 2 === 0 ? "Male" : "Female";

  return {
    name: `${first.charAt(0).toUpperCase() + first.slice(1)} ${last}`,
    username: `demo_donor_${num}`,
    email: `demo.donor.${num}@medisync.demo`,
    profile: {
      dob: new Date(`${1985 + (idx % 16)}-0${(idx % 9) + 1}-15`),
      gender,
      height: { feet: 5, inches: 4 + (idx % 7) },
      bloodGroup,
      allergies: "None",
      chronicIllnesses: [],
      location,
      bloodDonorStatus: idx % 3 === 0 ? "willingly" : "yes",
      bloodDonationContactNumber: `017120001${num}`,
      emergencyContacts: [
        {
          name: `Family Contact ${num}`,
          relation: "Brother",
          phone: `018120001${num}`,
          email: `contact.${num}@medisync.demo`,
        },
      ],
    },
  };
});
