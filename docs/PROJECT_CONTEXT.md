# MediSync Project Context

## 1. Scope

MediSync is a personal health dashboard built as a React 19 + Vite SPA (`client/`) and an Express 5 + Mongoose 9 API (`server/`) backed by MongoDB. It stores health logs, medicines, doctors, lifestyle assessments, medical document images, AI health summaries, AI chat conversations, and community blood donor/request listings.

## 2. Actual Stack

- **Frontend (`client/`)**: React 19, Vite 7, `react-router-dom` v7, Tailwind CSS v4 (`@tailwindcss/vite` + `client/src/styles/`), `chart.js` + `react-chartjs-2`, `lucide-react`, `react-icons`, `jspdf` + `html2canvas`.
- **Backend (`server/`)**: Node.js (ESM), Express 5, Mongoose 9, Zod (`server/validators/`), `jsonwebtoken`, `bcryptjs`, `pdfkit`, `@google/genai`, `cloudinary`, `nodemailer`, `node-cron`.

## 3. Core Features

- **Auth & Account**: Signup/login (`identifier` as email or username), `bcryptjs` password hashing, JWT `{ id: user._id }` stored in `localStorage`.
- **Profile & Settings**: Single `Profile` per user (`User.name` updated alongside profile fields), profile photo upload/delete (`PUT/DELETE /api/profile/photo`), and blood donor opt-in/location/compensation fields.
- **Health Tracking**: `bp`, `diabetes`, and `weight` logs scoped by `user: req.userId` with BMI calculation (`server/utils/healthCalculations.js`).
- **Medicines**: `morning`, `noon`, `night` dosage times, active/inactive tracking, pricing, and Cloudinary image URLs (capped at 10 per user).
- **Doctors**: User-owned doctor registry with degrees, specialities, and embedded chambers (capped at 5 per user).
- **Prescriptions & Reports**: Cloudinary image URLs with optional Gemini AI summary (`medicalDocumentAiService.js`, capped at 5 per user each).
- **Lifestyle Score**: Questionnaire scored server-side (`server/utils/lifestyleScoring.js`) with grades `A+`, `A`, `A-`, `B`, `C`, storing the latest 7 results.
- **Blood Donor Search & Requests**: Public donor search (`GET /api/blood/donors`) and community blood requests (`POST/GET/PUT/DELETE /api/blood/requests`, guest management tokens via `bloodRequestAuth.js`, rate-limited via `BloodRequestRateLimit`).
- **Dashboard, AI Summary & PDF Export**: Aggregated dashboard (`GET /api/dashboard`), cached per-user AI health summary (`AIReport`), AI health assistant chat (`AIChat`, `AIChatData`, `AIChatDailyUsage`), and server-side PDF export (`GET /api/export/health-report`).

## 4. Client Route Shape

- **Public**: `/`, `/login`, `/signup`, `/lifestyle`, `/blood-search`, `/blood-request`
- **Protected** (`ProtectedRoute`): `/dashboard`, `/medicines`, `/health`, `/prescriptions`, `/reports`, `/doctors`, `/profile`, `/settings`, `/assistant`

## 5. Core Invariants

1. Every user-owned record is scoped by `user: req.userId` on the server.
2. Auth uses `Authorization: Bearer <token>` verified by `server/middlewares/auth.js`.
3. Request payloads for `auth`, `blood`, `medicine`, and `profile` are validated with Zod (`server/middlewares/validate.js`).
4. Do not alter `server/utils/healthCalculations.js` or `server/utils/lifestyleScoring.js` without explicit verification.
5. Keep source files under 350 lines and follow the `//` comment convention in [AGENTS.md](../AGENTS.md).
