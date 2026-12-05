// server/data/demoPersonas.js

// Defines 4 realistic read-only demo personas with seeded health data.
// Used by the demo seed script and one-click demo login service.

// Returns an ISO date string (YYYY-MM-DD) offset by daysAgo from today.
function daysAgoDateString(daysAgo) {
  const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
  return date.toISOString().slice(0, 10);
}

// Returns a Date object offset by daysAgo from today.
function daysAgoDate(daysAgo) {
  return new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
}

export const DEMO_PERSONAS = [
  {
    key: "anika",
    name: "Anika Rahman",
    username: "demo_anika",
    email: "demo.anika@medisync.demo",
    tagline: "Type 2 Diabetes & Hypertension",
    highlights: "BP & glucose logs, 2 daily medicines, Endocrinologist",
    profile: {
      dob: new Date("1986-04-12"),
      gender: "Female",
      height: { feet: 5, inches: 4 },
      bloodGroup: "B+",
      allergies: "Penicillin",
      chronicIllnesses: ["Type 2 Diabetes", "Hypertension"],
      location: { division: "Dhaka", district: "Dhaka", upazila: "Dhaka Metropolitan Area" },
      bloodDonorStatus: "no",
      emergencyContacts: [
        {
          name: "Tariq Rahman",
          relation: "Husband",
          phone: "01711000101",
          email: "tariq.demo@medisync.demo",
        },
      ],
    },
    medicines: [
      {
        name: "Metformin 500mg",
        type: "tablet",
        pricingType: "strip",
        pricePerStrip: 45,
        piecesPerStrip: 10,
        dosage: [
          { time: "morning", quantity: 1 },
          { time: "night", quantity: 1 },
        ],
        startDate: daysAgoDate(60),
        isActive: true,
      },
      {
        name: "Amlodipine 5mg",
        type: "tablet",
        pricingType: "strip",
        pricePerStrip: 55,
        piecesPerStrip: 10,
        dosage: [{ time: "morning", quantity: 1 }],
        startDate: daysAgoDate(45),
        isActive: true,
      },
    ],
    healthLogs: [
      { type: "bp", High: 136, Low: 86, recordedAt: daysAgoDateString(5) },
      { type: "bp", High: 128, Low: 82, recordedAt: daysAgoDateString(2) },
      {
        type: "diabetes",
        glucose: 7.4,
        glucoseTiming: "fasting",
        recordedAt: daysAgoDateString(4),
      },
      {
        type: "diabetes",
        glucose: 6.6,
        glucoseTiming: "fasting",
        recordedAt: daysAgoDateString(1),
      },
      { type: "weight", weight: 64, recordedAt: daysAgoDateString(3) },
    ],
    doctors: [
      {
        name: "Dr. Mahbubur Rashid",
        specialty: "Endocrinology",
        designation: "Associate Professor",
        hospital: "BIRDEM General Hospital",
        chambers: [
          {
            name: "Popular Diagnostic Dhanmondi",
            district: "Dhaka",
            address: "House 16, Road 2, Dhanmondi",
            phone: "01711000201",
            visitFee: 1000,
            visitingDays: ["Sat", "Mon", "Wed"],
          },
        ],
      },
    ],
    lifestyle: {
      answers: { sleep: 7, exercise: 3, water: 2.2, stress: 2 },
      categoryScores: { sleep: 80, activity: 72, nutrition: 76, stress: 70 },
      totalScore: 75,
      grade: "A-",
      feedback: "Consistent glycemic routine; add 15 minutes of brisk walking.",
    },
  },
  {
    key: "tanvir",
    name: "Tanvir Ahmed",
    username: "demo_tanvir",
    email: "demo.tanvir@medisync.demo",
    tagline: "Active Fitness & O+ Blood Donor",
    highlights: "Healthy vitals, O+ donor profile, Grade A+ lifestyle",
    profile: {
      dob: new Date("1995-09-20"),
      gender: "Male",
      height: { feet: 5, inches: 10 },
      bloodGroup: "O+",
      allergies: "None",
      chronicIllnesses: [],
      location: { division: "Dhaka", district: "Dhaka", upazila: "Dhaka Metropolitan Area" },
      bloodDonorStatus: "yes",
      bloodDonationContactNumber: "01711000102",
      emergencyContacts: [
        {
          name: "Nabila Ahmed",
          relation: "Sister",
          phone: "01711000103",
          email: "nabila.demo@medisync.demo",
        },
      ],
    },
    medicines: [
      {
        name: "Vitamin D3 2000 IU",
        type: "capsule",
        pricingType: "strip",
        pricePerStrip: 120,
        piecesPerStrip: 10,
        dosage: [{ time: "noon", quantity: 1 }],
        startDate: daysAgoDate(30),
        isActive: true,
      },
    ],
    healthLogs: [
      { type: "bp", High: 118, Low: 76, recordedAt: daysAgoDateString(4) },
      { type: "bp", High: 116, Low: 74, recordedAt: daysAgoDateString(1) },
      {
        type: "diabetes",
        glucose: 5.1,
        glucoseTiming: "fasting",
        recordedAt: daysAgoDateString(2),
      },
      { type: "weight", weight: 72, recordedAt: daysAgoDateString(1) },
    ],
    doctors: [
      {
        name: "Dr. Sadia Chowdhury",
        specialty: "Internal Medicine",
        designation: "Consultant",
        hospital: "United Hospital Dhaka",
        chambers: [
          {
            name: "Uttara Medical Chamber",
            district: "Dhaka",
            address: "Sector 7, Uttara",
            phone: "01711000202",
            visitFee: 800,
            visitingDays: ["Sun", "Tue", "Thu"],
          },
        ],
      },
    ],
    lifestyle: {
      answers: { sleep: 8, exercise: 5, water: 3, stress: 1 },
      categoryScores: { sleep: 92, activity: 95, nutrition: 90, stress: 88 },
      totalScore: 91,
      grade: "A+",
      feedback: "Excellent sleep, hydration, and regular cardiovascular training.",
    },
  },
  {
    key: "farhana",
    name: "Farhana Islam",
    username: "demo_farhana",
    email: "demo.farhana@medisync.demo",
    tagline: "Asthma & Seasonal Allergy Care",
    highlights: "Inhaler & daily tablet schedule, Pulmonologist",
    profile: {
      dob: new Date("1992-11-05"),
      gender: "Female",
      height: { feet: 5, inches: 3 },
      bloodGroup: "A+",
      allergies: "Dust mites, pollen",
      chronicIllnesses: ["Asthma"],
      location: {
        division: "Chattogram",
        district: "Chattogram",
        upazila: "Chattogram Metropolitan Area",
      },
      bloodDonorStatus: "willingly",
      bloodDonationContactNumber: "01811000104",
      emergencyContacts: [
        {
          name: "Kamrul Islam",
          relation: "Father",
          phone: "01811000105",
          email: "kamrul.demo@medisync.demo",
        },
      ],
    },
    medicines: [
      {
        name: "Montelukast 10mg",
        type: "tablet",
        pricingType: "strip",
        pricePerStrip: 160,
        piecesPerStrip: 10,
        dosage: [{ time: "night", quantity: 1 }],
        startDate: daysAgoDate(90),
        isActive: true,
      },
      {
        name: "Salbutamol Inhaler",
        type: "inhaler",
        pricingType: "unit",
        pricePerUnit: 290,
        unitsPerMonth: 1,
        dosage: [{ time: "morning", quantity: 1 }],
        startDate: daysAgoDate(90),
        isActive: true,
      },
    ],
    healthLogs: [
      { type: "bp", High: 114, Low: 74, recordedAt: daysAgoDateString(3) },
      { type: "weight", weight: 56, recordedAt: daysAgoDateString(2) },
    ],
    doctors: [
      {
        name: "Dr. Rezaul Karim",
        specialty: "Pulmonology",
        designation: "Senior Consultant",
        hospital: "Evercare Hospital Chattogram",
        chambers: [
          {
            name: "CSCR Medical Centre",
            district: "Chattogram",
            address: "OR Nizam Road, Panchlaish",
            phone: "01811000203",
            visitFee: 1000,
            visitingDays: ["Sat", "Tue", "Thu"],
          },
        ],
      },
    ],
    lifestyle: {
      answers: { sleep: 7.5, exercise: 3, water: 2.4, stress: 2 },
      categoryScores: { sleep: 84, activity: 78, nutrition: 82, stress: 78 },
      totalScore: 81,
      grade: "A",
      feedback: "Good asthma control and steady daily habits.",
    },
  },
  {
    key: "rafiq",
    name: "Rafiqul Hasan",
    username: "demo_rafiq",
    email: "demo.rafiq@medisync.demo",
    tagline: "Senior Cardiac & Cholesterol Care",
    highlights: "3 cardiac medicines, BP trend tracking, Cardiologist",
    profile: {
      dob: new Date("1962-01-18"),
      gender: "Male",
      height: { feet: 5, inches: 7 },
      bloodGroup: "AB+",
      allergies: "Sulfa drugs",
      chronicIllnesses: ["Hypertension", "High Cholesterol"],
      location: { division: "Sylhet", district: "Sylhet", upazila: "Sylhet Sadar" },
      bloodDonorStatus: "no",
      emergencyContacts: [
        {
          name: "Imran Hasan",
          relation: "Son",
          phone: "01911000106",
          email: "imran.demo@medisync.demo",
        },
      ],
    },
    medicines: [
      {
        name: "Atorvastatin 20mg",
        type: "tablet",
        pricingType: "strip",
        pricePerStrip: 180,
        piecesPerStrip: 10,
        dosage: [{ time: "night", quantity: 1 }],
        startDate: daysAgoDate(120),
        isActive: true,
      },
      {
        name: "Bisoprolol 2.5mg",
        type: "tablet",
        pricingType: "strip",
        pricePerStrip: 70,
        piecesPerStrip: 10,
        dosage: [{ time: "morning", quantity: 1 }],
        startDate: daysAgoDate(120),
        isActive: true,
      },
    ],
    healthLogs: [
      { type: "bp", High: 138, Low: 88, recordedAt: daysAgoDateString(6) },
      { type: "bp", High: 132, Low: 84, recordedAt: daysAgoDateString(3) },
      { type: "bp", High: 126, Low: 80, recordedAt: daysAgoDateString(1) },
      { type: "weight", weight: 74, recordedAt: daysAgoDateString(2) },
    ],
    doctors: [
      {
        name: "Dr. Mizanur Rahman",
        specialty: "Cardiology",
        designation: "Professor",
        hospital: "National Heart Foundation",
        chambers: [
          {
            name: "Ibn Sina Hospital Sylhet",
            district: "Sylhet",
            address: "Subhanighat Point, Sylhet",
            phone: "01911000204",
            visitFee: 1200,
            visitingDays: ["Sun", "Mon", "Wed"],
          },
        ],
      },
    ],
    lifestyle: {
      answers: { sleep: 7, exercise: 2, water: 2, stress: 2 },
      categoryScores: { sleep: 78, activity: 66, nutrition: 74, stress: 72 },
      totalScore: 73,
      grade: "B",
      feedback: "BP trending down nicely; keep low-sodium meals and daily walks.",
    },
  },
];

// Public persona metadata exposed to the Login quick-pick UI.
export const PUBLIC_DEMO_PERSONAS = DEMO_PERSONAS.map((persona) => ({
  key: persona.key,
  name: persona.name,
  username: persona.username,
  tagline: persona.tagline,
  highlights: persona.highlights,
  bloodGroup: persona.profile.bloodGroup,
}));
