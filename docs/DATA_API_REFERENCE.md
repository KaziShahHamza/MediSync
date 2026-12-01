# MediSync Data and API Reference

## 1. Auth, Encryption & Ownership Rules

- `server/middlewares/auth.js` (via `server/utils/authCookie.js`) verifies the `medisync_token` `httpOnly; SameSite=Lax` session cookie or `Authorization: Bearer <token>` (7-day JWT payload `{ id: user._id }`) and sets `req.userId`.
- All user-owned records are scoped by `user: req.userId` on the server.
- `server/utils/fieldEncryption.js` applies backwards-compatible AES-256-GCM encryption (`enc:v1:...`) to private medical text fields (`Profile.allergies`, `Profile.surgeries`, `AIChatData.profile.allergies`, `AIChatData.profile.surgeries`, `Doctor.notes`, `Prescription.aiSummary`, `Report.aiSummary`, `AIReport.summary`) while keeping donor search fields queryable.
- `server/middlewares/validate.js` validates request bodies with Zod schemas in `server/validators/` across `auth`, `blood`, `doctor`, `health`, `lifestyle`, `medicine`, `prescription`, `profile`, and `report` routes.

## 2. Model Inventory (`server/models/`)

- **User**: `name`, `username` (unique, lowercase), `email` (unique, lowercase), `password` (bcrypt hash).
- **Profile**: `user` (unique), `dob`, `gender` (`Male`/`Female`/`Other`), `height` (`feet`, `inches`), `bloodGroup`, `allergies`, `chronicIllnesses`, `surgeries`, `smoking`, `alcohol`, `exercise`, `diet`, `emergencyContact`, blood donor fields (`bloodDonorStatus`, `bloodDonationCompensation`, `bloodDonationContactNumber`, `location`).
- **Medicine**: `user`, `name`, `dosageTimes` (`morning`/`noon`/`night`), `imageUrl`, `startDate`, `endDate`, `isActive` (capped at 10 per user).
- **HealthLog**: `user`, `type` (`bp`/`diabetes`/`weight`), `High`, `Low`, `glucose`, `glucoseTiming` (`fasting`/`postMeal`/`random`), `weight`, `recordedAt` (`YYYY-MM-DD`), `note`.
- **Doctor**: `user`, `name`, `bmdcRegNo`, `degrees`, `specialities`, `designation`, `primaryHospital`, `chambers`, `contactInfo`, `notes` (capped at 5 per user).
- **Prescription** & **Report**: `user`, `title`, `imageUrl`, `aiSummary`, `aiAnalyzedAt` (each capped at 5 per user).
- **LifestyleAssessment**: `user`, `answers`, `categoryScores`, `totalScore` (0–100), `grade` (`A+`/`A`/`A-`/`B`/`C`), `feedback`, `assessedAt`.
- **AIReport**: `user` (unique), `summary`, `generatedAt`.
- **AIChat**, **AIChatData** (`aiChatData/` subschemas), **AIChatDailyUsage**: User-scoped assistant conversations, synced health/doctor/profile context, and daily usage limits.
- **BloodRequest** & **BloodRequestRateLimit**: Community blood requests with `managementTokenHash`, `requesterIpHash`, `deviceId`, location, hospital, and rate-limit tracking.
- **EmergencyAlert**: User-scoped emergency email alert log.

## 3. API Route Map (`server/routes/`)

- **Auth (`/api/auth`)**: `POST /signup`, `POST /login` (Zod-validated; issue `httpOnly` cookie), `GET /me` (auth), `POST /logout`.
- **Profile (`/api/profile`, auth)**: `GET /`, `POST /`, `PUT /`, `PUT /photo`, `DELETE /photo` (Zod-validated; returns `{ user, profile }`).
- **Health (`/api/health`, auth)**: `POST /`, `GET /`, `DELETE /:id`.
- **Medicines (`/api/medicines`, auth)**: `GET /`, `POST /`, `PUT /:id`, `DELETE /:id` (Zod-validated).
- **Doctors (`/api/doctors`, auth)**: `GET /`, `POST /`, `PUT /:id`, `DELETE /:id`.
- **Prescriptions (`/api/prescriptions`, auth)**: `GET /`, `POST /`, `POST /:id/analyze`, `DELETE /:id`.
- **Reports (`/api/reports`, auth)**: `GET /`, `POST /`, `POST /:id/analyze`, `DELETE /:id`.
- **Lifestyle (`/api/lifestyle`, auth)**: `POST /`, `GET /`, `GET /latest`.
- **Blood (`/api/blood`)**: `GET /donors`, `POST /requests`, `GET /requests`, `POST /requests/:id/authorize`, `PUT /requests/:id`, `DELETE /requests/:id` (Zod-validated + `bloodRequestAuth`).
- **Dashboard & Export (`/api/dashboard`, `/api/export`, auth)**: `GET /api/dashboard`, `GET /api/export/health-report`.
- **AI (`/api/ai`, auth)**: `GET /summary`, `POST /summary/generate`, `GET /chats`, `GET /chats/:chatId`, `POST /chats`, `POST /chats/:chatId/messages`, `DELETE /chats/:chatId`.
