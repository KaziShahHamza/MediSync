# MediSync Codebase Map

## 1. Repository Layout

```text
medicine_2/
├── .agents/                  # Workspace plugin, skills, and subagents
├── .docs/                    # Architecture, map, API reference, and guides
├── .github/workflows/        # GitHub Actions CI
├── figma/                    # Figma 1x PNGs (pages/) and SVG assets (assets/)
├── client/src/
│   ├── App.jsx               # Providers and React Router routes
│   ├── index.css             # Tailwind v4 + modular CSS imports
│   ├── styles/               # core/, layout/, components/, utilities/
│   ├── context/              # Auth, Chatbot, Doctor, Lifestyle, Medicine, Prescription, Profile, Report
│   ├── hooks/                # blood-request/, medicine-form/, settings/, useAssistant, useBloodSearch, useDashboard, useDoctorForm, useHealthLogs, useLifestyleAssessment, useMedicalRecordPage, useMedicines
│   ├── pages/                # Assistant, BloodRequest, BloodSearch, Dashboard, Doctors, Health, Home, LifestyleScore, Login, Medicines, Prescriptions, Profile, Reports, Settings, Signup
│   ├── components/           # ai-assistant/, blood/, dashboard/, doctor/, footer/, health/, home/, lifestyle/, medical-record/, medicine/, navbar/, profile/, settings/, AuthLayout.jsx
│   ├── data/                 # districtsData.js, hospitalsData.js, lifestyleQuestions.js, medicineOptions.js, settingsData.js, doctor/
│   └── utils/                # blood/, doctor/, emergencyCard/, medicine/, settings/, chatbotHelpers.js, emergencyWhatsApp.js, lifestyleScoring.js, maps.js, medicalRecordConfig.js
└── server/
    ├── server.js             # Express app bootstrap & route mounting
    ├── routes/               # 12 *.routes.js modules
    ├── middlewares/          # auth.js, validate.js, bloodRequestAuth.js, aiChatValidation.js
    ├── validators/           # Zod schemas (auth, bloodRequest, common, medicine, profile, profilePhoto)
    ├── controllers/          # Feature controllers (+ blood/, medicine/)
    ├── services/             # Business logic & AI/PDF/email services (+ blood/)
    ├── prompts/              # aiChatPrompt.js, aiHealthSummaryPrompt.js, medicalDocumentPrompts.js
    ├── models/               # 14 Mongoose models (+ aiChatData/ subschemas)
    └── utils/                # healthCalculations.js, lifestyleScoring*.js, profileHelpers.js, blood/, emergency/, medicine/, pdf/
```

## 2. Feature Vertical Slices

| Feature | Server Route / Controller / Service / Model | Client Context / Hook / Page |
| ------- | ------------------------------------------- | ---------------------------- |
| Auth | `auth.routes.js` → `authController.js` → `authService.js` → `User.js` | `AuthContext.jsx` → `Login.jsx`, `Signup.jsx` |
| Profile | `profile.routes.js` → `profileController.js` → `profileService.js` → `Profile.js` | `ProfileContext.jsx`, `hooks/settings/` → `Profile.jsx`, `Settings.jsx` |
| Health | `health.routes.js` → `healthController.js` → `healthService.js` → `HealthLog.js` | `useHealthLogs.js` → `Health.jsx` |
| Medicines | `medicine.routes.js` → `controllers/medicine/` → `medicineService.js` → `Medicine.js` | `MedicineContext.jsx`, `useMedicines.js` → `Medicines.jsx` |
| Doctors | `doctor.routes.js` → `doctorController.js` → `doctorService.js` → `Doctor.js` | `DoctorContext.jsx`, `useDoctorForm.js` → `Doctors.jsx` |
| Prescriptions & Reports | `prescription.routes.js`, `report.routes.js` → `medicalDocumentAiService.js` → `Prescription.js`, `Report.js` | `PrescriptionContext.jsx`, `ReportContext.jsx`, `useMedicalRecordPage.js` → `Prescriptions.jsx`, `Reports.jsx` |
| Lifestyle | `lifestyle.routes.js` → `lifestyleController.js` → `lifestyleService.js` → `LifestyleAssessment.js` | `LifestyleContext.jsx`, `useLifestyleAssessment.js` → `LifestyleScore.jsx` |
| Blood | `blood.routes.js` → `controllers/blood/` → `services/blood/` → `BloodRequest.js`, `BloodRequestRateLimit.js` | `hooks/blood-request/`, `useBloodSearch.js` → `BloodRequest.jsx`, `BloodSearch.jsx` |
| Dashboard & Export | `dashboard.routes.js`, `export.routes.js` → `dashboardService.js`, `exportService.js`, `pdfService.js` | `useDashboard.js` → `Dashboard.jsx` |
| AI Summary & Assistant | `ai.routes.js` → `aiSummaryController.js`, `aiChatController.js` → `ai*Service.js` → `AIReport.js`, `AIChat*.js` | `ChatbotContext.jsx`, `useAssistant.js` → `Assistant.jsx`, `Dashboard.jsx` |
