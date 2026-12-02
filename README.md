# MediSync

A full-stack personal health dashboard for tracking health metrics, medicines, doctors, prescriptions, medical reports, lifestyle scores, blood donor requests, and AI-assisted health summaries.

## Tech Stack

- **Frontend (`client/`)**: React 19, Vite 7, React Router 7, Tailwind CSS v4, Chart.js (`react-chartjs-2`), Lucide React, React Icons, jsPDF + html2canvas.
- **Backend (`server/`)**: Node.js (ESM), Express 5, Mongoose 9 (MongoDB), Zod validation, JWT (`jsonwebtoken`), `bcryptjs`, `google-auth-library`, Google Gemini (`@google/genai`), Cloudinary, PDFKit, Resend + Brevo HTTPS email, `node-cron`.

## Repository Structure

```text
medicine_2/
├── client/          # React + Vite SPA
├── server/          # Express + Mongoose API
├── docs/            # Architecture, API reference, codebase map, and dev guide
├── .agents/         # Workspace plugin, skills, and subagents
├── .github/         # GitHub Actions CI workflows
├── figma/           # Figma PNG page references (pages/) and SVG assets (assets/)
├── AGENTS.md        # Guidelines and invariants for AI coding agents
├── plan.md          # Multi-phase stabilization, cleanup, and design plan
└── README.md        # Project setup and overview
```

## Prerequisites

- Node.js 20+ and npm
- MongoDB instance (`MONGO_URI`)
- Google Gemini API key (`GEMINI_API_KEY`) for AI summaries and chat
- Cloudinary account for document/medicine/profile image uploads
- Resend (`RESEND_API_KEY`) and/or Brevo (`BREVO_API_KEY`) HTTPS API keys for OTP & emergency alert emails
- Google OAuth Client ID (`GOOGLE_CLIENT_ID` / `VITE_GOOGLE_CLIENT_ID`) for Google Sign-In (optional)

## Environment Variables

### `server/.env`

- `PORT` (defaults to `5000`)
- `MONGO_URI`
- `JWT_SECRET`
- `FIELD_ENCRYPTION_KEY` (optional, recommended 32-byte hex/base64 key for AES-256-GCM field encryption; falls back to HKDF-derived `JWT_SECRET`)
- `CLIENT_URL` (comma-separated allowed frontend origins for CORS)
- `GEMINI_API_KEY`
- `RESEND_API_KEY` (primary HTTPS email provider)
- `RESEND_FROM_EMAIL` (optional, defaults to `MediSync <onboarding@resend.dev>`)
- `BREVO_API_KEY` (HTTPS email fallback when Resend is unavailable or restricted)
- `BREVO_FROM_EMAIL` / `EMAIL_FROM` (optional sender address)
- `GOOGLE_CLIENT_ID` (optional, enables `POST /api/auth/google`)
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

### `client/.env`

- `VITE_API_URL`
- `VITE_GOOGLE_CLIENT_ID` (optional, enables Google Sign-In button)
- `VITE_CLOUDINARY_CLOUD_NAME`
- `VITE_CLOUDINARY_UPLOAD_PRESET`

## Local Development

Install dependencies and run both apps in separate terminals:

```bash
# Backend (http://localhost:5000)
cd server
npm install
npm run dev
```

```bash
# Frontend (Vite dev server)
cd client
npm install
npm run dev
```

## Verification Scripts

```bash
# Frontend lint & production build
cd client && npm run lint
cd client && npm run build

# Backend JS syntax check
find server -name "*.js" -not -path "*/node_modules/*" -print0 | xargs -0 -n1 node --check
```

## Core Features & API Prefixes

- **Auth & Profile**: `/api/auth`, `/api/profile`

## Authentication, Demo & Guest Modes

- **Password & Email OTP Reset**: Authenticated users can update their password in **Settings** (`PATCH /api/auth/password`). Forgot-password (`POST /api/auth/forgot-password` & `POST /api/auth/reset-password`) sends a 6-digit SHA-256 hashed OTP (10-minute expiry, max 5 attempts) over HTTPS via Resend with Brevo fallback.
- **Google Sign-In**: `@react-oauth/google` + `google-auth-library` (`POST /api/auth/google`) verifies Google ID tokens and links or provisions accounts.
- **Read-Only Demo Personas**: Seed 4 realistic personas (`demo_anika`, `demo_tanvir`, `demo_farhana`, `demo_rafiq`) via `cd server && npm run seed:demo` (or auto-seeded on first click from Login). Non-`GET` mutations are blocked by `demoReadOnly`.
- **2-Hour Writable Guest Session**: Visitors can launch a temporary writable sandbox (`POST /api/auth/guest`, 3/IP/hour, capped at 3 AI requests and 2 image uploads). A `node-cron` job purges expired guest accounts, owned MongoDB records, and Cloudinary assets every 15 minutes.
- **Health Tracking (BP, Diabetes, Weight, BMI)**: `/api/health`
- **Medicines & Prescriptions & Reports**: `/api/medicines`, `/api/prescriptions`, `/api/reports`
- **Doctors Registry**: `/api/doctors`
- **Lifestyle Assessment**: `/api/lifestyle`
- **Blood Search & Requests**: `/api/blood`
- **Dashboard, AI Assistant & PDF Export**: `/api/dashboard`, `/api/ai`, `/api/export`

## Git Workflow

- `main` is kept clean and untouched by direct commits.
- All changes are developed on short-lived branches, merged via Pull Request into `main`, and deleted after merge.
