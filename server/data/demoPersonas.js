// server/data/demoPersonas.js

// Defines 4 realistic read-only demo personas with complete seeded health data.
// Used by the demo seed script and one-click demo login service.

import {
  buildDemoAIChats,
  buildDemoDocuments,
  buildDemoHealthLogs,
  daysAgoDate,
} from "./demoSharedRecords.js";

function med(name, type, pricePerStrip, dosage, daysAgo, img, notes) {
  return {
    name,
    type,
    pricingType: "strip",
    pricePerStrip,
    piecesPerStrip: 10,
    dosage,
    startDate: daysAgoDate(daysAgo),
    endDate: daysAgoDate(-30),
    imageUrl: img,
    notes,
    isActive: true,
  };
}

export const DEMO_PERSONAS = [
  {
    key: "anika",
    name: "Anika Rahman",
    username: "demo_anika",
    email: "demo.anika@medisync.demo",
    tagline: "Type 2 Diabetes & Hypertension",
    highlights: "4+ vitals, 4 medicines, 2 doctors, AI chats & reports",
    profile: {
      dob: new Date("1986-04-12"),
      gender: "Female",
      height: { feet: 5, inches: 4 },
      bloodGroup: "B+",
      allergies: "Penicillin, Sulfa drugs",
      chronicIllnesses: ["Type 2 Diabetes", "Hypertension"],
      location: { division: "Dhaka", district: "Dhaka", upazila: "Dhanmondi" },
      bloodDonorStatus: "no",
      emergencyContacts: [
        { name: "Tariq Rahman", relation: "Husband", phone: "01711000101", email: "tariq.demo@medisync.demo" },
      ],
    },
    medicines: [
      med("Metformin 500mg", "tablet", 45, [{ time: "morning", quantity: 1 }, { time: "night", quantity: 1 }], 60, "/demo/medicine-1.jpeg", "Take after meals"),
      med("Amlodipine 5mg", "tablet", 55, [{ time: "morning", quantity: 1 }], 45, "/demo/medicine-2.jpeg", "Take at the same time daily"),
      med("Atorvastatin 10mg", "tablet", 120, [{ time: "night", quantity: 1 }], 40, "/demo/medicine-1.jpeg", "Take before bedtime"),
      med("Vitamin D3 2000 IU", "capsule", 150, [{ time: "noon", quantity: 1 }], 30, "/demo/medicine-2.jpeg", "Take with lunch"),
    ],
    healthLogs: buildDemoHealthLogs({ baseSys: 126, baseDia: 82, baseWeight: 64, baseGlucose: 6.4 }),
    doctors: [
      {
        name: "Dr. Mahbubur Rashid",
        specialty: "Endocrinology",
        designation: "Associate Professor",
        hospital: "BIRDEM General Hospital",
        chambers: [{ name: "Popular Diagnostic Dhanmondi", district: "Dhaka", address: "House 16, Road 2, Dhanmondi", phone: "01711000201", visitFee: 1000, visitingDays: ["Sat", "Mon", "Wed"] }],
      },
      {
        name: "Dr. Farhana Yasmin",
        specialty: "Cardiology",
        designation: "Senior Consultant",
        hospital: "United Hospital Dhaka",
        chambers: [{ name: "United Heart Center", district: "Dhaka", address: "Plot 15, Road 71, Gulshan", phone: "01711000202", visitFee: 1200, visitingDays: ["Sun", "Tue", "Thu"] }],
      },
    ],
    ...buildDemoDocuments("Anika Rahman"),
    aiChats: buildDemoAIChats("Type 2 Diabetes & Hypertension"),
    lifestyleHistory: [
      { answers: { sleep: 6, exercise: 2, water: 2, stress: 3 }, categoryScores: { sleep: 70, activity: 62, nutrition: 72, stress: 65 }, totalScore: 67, grade: "C", feedback: "Increase daily walking and water intake.", assessedAt: daysAgoDate(28) },
      { answers: { sleep: 7, exercise: 3, water: 3, stress: 2 }, categoryScores: { sleep: 82, activity: 76, nutrition: 80, stress: 75 }, totalScore: 78, grade: "B", feedback: "Great progress on sleep and hydration.", assessedAt: daysAgoDate(3) },
    ],
  },
  {
    key: "rafiq",
    name: "Rafiqul Islam",
    username: "demo_rafiq",
    email: "demo.rafiq@medisync.demo",
    tagline: "Asthma & Seasonal Allergies",
    highlights: "4+ vitals, 4 medicines, 2 doctors, AI chats & reports",
    profile: {
      dob: new Date("1991-09-22"),
      gender: "Male",
      height: { feet: 5, inches: 8 },
      bloodGroup: "O+",
      allergies: "Dust mites, Pollen",
      chronicIllnesses: ["Mild Asthma", "Allergic Rhinitis"],
      location: { division: "Chattogram", district: "Chattogram", upazila: "Panchlaish" },
      bloodDonorStatus: "yes",
      bloodDonationContactNumber: "01711000301",
      emergencyContacts: [
        { name: "Nadia Islam", relation: "Sister", phone: "01711000302", email: "nadia.demo@medisync.demo" },
      ],
    },
    medicines: [
      med("Montelukast 10mg", "tablet", 160, [{ time: "night", quantity: 1 }], 50, "/demo/medicine-1.jpeg", "Take before sleep"),
      med("Fexofenadine 120mg", "tablet", 90, [{ time: "morning", quantity: 1 }], 35, "/demo/medicine-2.jpeg", "For seasonal allergy relief"),
      med("Salbutamol Inhaler", "inhaler", 280, [{ time: "morning", quantity: 1 }], 90, "/demo/medicine-1.jpeg", "Use as needed for wheezing"),
      med("Multivitamin Plus", "tablet", 80, [{ time: "noon", quantity: 1 }], 25, "/demo/medicine-2.jpeg", "Take after lunch"),
    ],
    healthLogs: buildDemoHealthLogs({ baseSys: 118, baseDia: 76, baseWeight: 72, baseGlucose: 5.4 }),
    doctors: [
      {
        name: "Dr.Kamrul Hasan",
        specialty: "Pulmonology",
        designation: "Consultant",
        hospital: "Chattogram Medical College",
        chambers: [{ name: "Chevron Clinical Lab", district: "Chattogram", address: "O.R. Nizam Road", phone: "01711000401", visitFee: 900, visitingDays: ["Sat", "Tue", "Thu"] }],
      },
      {
        name: "Dr. Nusrat Jahan",
        specialty: "ENT",
        designation: "Assistant Professor",
        hospital: "Parkview Hospital",
        chambers: [{ name: "Parkview ENT Wing", district: "Chattogram", address: "Panchlaish", phone: "01711000402", visitFee: 800, visitingDays: ["Sun", "Wed"] }],
      },
    ],
    ...buildDemoDocuments("Rafiqul Islam"),
    aiChats: buildDemoAIChats("Asthma & Seasonal Allergies"),
    lifestyleHistory: [
      { answers: { sleep: 7, exercise: 3, water: 3, stress: 2 }, categoryScores: { sleep: 80, activity: 78, nutrition: 76, stress: 74 }, totalScore: 77, grade: "B", feedback: "Good routine; avoid late-night dust exposure.", assessedAt: daysAgoDate(20) },
      { answers: { sleep: 8, exercise: 4, water: 3, stress: 2 }, categoryScores: { sleep: 88, activity: 85, nutrition: 82, stress: 80 }, totalScore: 84, grade: "A", feedback: "Excellent consistency across all categories.", assessedAt: daysAgoDate(2) },
    ],
  },
  {
    key: "sadia",
    name: "Sadia Chowdhury",
    username: "demo_sadia",
    email: "demo.sadia@medisync.demo",
    tagline: "Hypothyroidism & Iron Deficiency",
    highlights: "4+ vitals, 4 medicines, 2 doctors, AI chats & reports",
    profile: {
      dob: new Date("1994-01-18"),
      gender: "Female",
      height: { feet: 5, inches: 3 },
      bloodGroup: "A+",
      allergies: "Shellfish, Ibuprofen",
      chronicIllnesses: ["Hypothyroidism", "Iron Deficiency Anemia"],
      location: { division: "Sylhet", district: "Sylhet", upazila: "Sylhet Sadar" },
      bloodDonorStatus: "no",
      emergencyContacts: [
        { name: "Imran Chowdhury", relation: "Brother", phone: "01711000501", email: "imran.demo@medisync.demo" },
      ],
    },
    medicines: [
      med("Levothyroxine 50mcg", "tablet", 35, [{ time: "morning", quantity: 1 }], 90, "/demo/medicine-1.jpeg", "Take on empty stomach 30m before breakfast"),
      med("Ferrous Sulfate 200mg", "tablet", 30, [{ time: "noon", quantity: 1 }], 45, "/demo/medicine-2.jpeg", "Take with vitamin C"),
      med("Calcium + D3", "tablet", 110, [{ time: "night", quantity: 1 }], 40, "/demo/medicine-1.jpeg", "Space 4h apart from thyroid tablet"),
      med("Folic Acid 5mg", "tablet", 20, [{ time: "morning", quantity: 1 }], 30, "/demo/medicine-2.jpeg", "Daily supplement"),
    ],
    healthLogs: buildDemoHealthLogs({ baseSys: 112, baseDia: 72, baseWeight: 56, baseGlucose: 5.2 }),
    doctors: [
      {
        name: "Dr. Tahmina Akter",
        specialty: "Endocrinology",
        designation: "Senior Consultant",
        hospital: "Sylhet MAG Osmani Medical",
        chambers: [{ name: "Ibn Sina Sylhet", district: "Sylhet", address: "Sobhanighat", phone: "01711000601", visitFee: 900, visitingDays: ["Sat", "Mon", "Wed"] }],
      },
      {
        name: "Dr. Rezaul Karim",
        specialty: "Internal Medicine",
        designation: "Associate Professor",
        hospital: "Mount Adora Hospital",
        chambers: [{ name: "Mount Adora Chamber 4", district: "Sylhet", address: "Akhalia", phone: "01711000602", visitFee: 800, visitingDays: ["Sun", "Tue"] }],
      },
    ],
    ...buildDemoDocuments("Sadia Chowdhury"),
    aiChats: buildDemoAIChats("Hypothyroidism & Anemia"),
    lifestyleHistory: [
      { answers: { sleep: 6, exercise: 2, water: 2, stress: 3 }, categoryScores: { sleep: 72, activity: 65, nutrition: 70, stress: 68 }, totalScore: 69, grade: "C", feedback: "Prioritize iron-rich foods and 7+ hours sleep.", assessedAt: daysAgoDate(25) },
      { answers: { sleep: 7, exercise: 3, water: 3, stress: 2 }, categoryScores: { sleep: 82, activity: 75, nutrition: 80, stress: 76 }, totalScore: 78, grade: "B", feedback: "Energy and nutrition scores improved steadily.", assessedAt: daysAgoDate(4) },
    ],
  },
  {
    key: "tanvir",
    name: "Tanvir Ahmed",
    username: "demo_tanvir",
    email: "demo.tanvir@medisync.demo",
    tagline: "Hypertension & Preventive Care",
    highlights: "4+ vitals, 4 medicines, 2 doctors, AI chats & reports",
    profile: {
      dob: new Date("1982-11-05"),
      gender: "Male",
      height: { feet: 5, inches: 10 },
      bloodGroup: "AB+",
      allergies: "Aspirin, Latex",
      chronicIllnesses: ["Hypertension", "Dyslipidemia"],
      location: { division: "Dhaka", district: "Dhaka", upazila: "Uttara" },
      bloodDonorStatus: "willingly",
      bloodDonationContactNumber: "01711000701",
      emergencyContacts: [
        { name: "Maliha Ahmed", relation: "Wife", phone: "01711000702", email: "maliha.demo@medisync.demo" },
      ],
    },
    medicines: [
      med("Losartan 50mg", "tablet", 80, [{ time: "morning", quantity: 1 }], 70, "/demo/medicine-1.jpeg", "Monitor BP weekly"),
      med("Rosuvastatin 10mg", "tablet", 140, [{ time: "night", quantity: 1 }], 60, "/demo/medicine-2.jpeg", "Take at night"),
      med("Omega-3 Fish Oil", "capsule", 220, [{ time: "noon", quantity: 1 }], 45, "/demo/medicine-1.jpeg", "Heart health support"),
      med("Magnesium Glycinate", "tablet", 180, [{ time: "night", quantity: 1 }], 20, "/demo/medicine-2.jpeg", "Supports sleep & recovery"),
    ],
    healthLogs: buildDemoHealthLogs({ baseSys: 130, baseDia: 84, baseWeight: 78, baseGlucose: 5.8 }),
    doctors: [
      {
        name: "Dr. Shafiqul Alam",
        specialty: "Cardiology",
        designation: "Professor",
        hospital: "National Heart Foundation",
        chambers: [{ name: "Labaid Uttara", district: "Dhaka", address: "Sector 13, Uttara", phone: "01711000801", visitFee: 1200, visitingDays: ["Sat", "Mon", "Thu"] }],
      },
      {
        name: "Dr. Arifur Rahman",
        specialty: "Internal Medicine",
        designation: "Consultant",
        hospital: "Evercare Hospital",
        chambers: [{ name: "Evercare OPD 2", district: "Dhaka", address: "Bashundhara R/A", phone: "01711000802", visitFee: 1100, visitingDays: ["Sun", "Wed"] }],
      },
    ],
    ...buildDemoDocuments("Tanvir Ahmed"),
    aiChats: buildDemoAIChats("Hypertension & Cholesterol"),
    lifestyleHistory: [
      { answers: { sleep: 6, exercise: 2, water: 2, stress: 3 }, categoryScores: { sleep: 68, activity: 64, nutrition: 70, stress: 62 }, totalScore: 66, grade: "C", feedback: "Reduce sodium and add brisk evening walks.", assessedAt: daysAgoDate(30) },
      { answers: { sleep: 7, exercise: 3, water: 3, stress: 2 }, categoryScores: { sleep: 78, activity: 74, nutrition: 78, stress: 74 }, totalScore: 76, grade: "B", feedback: "BP trending down nicely; keep low-sodium meals.", assessedAt: daysAgoDate(1) },
    ],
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
