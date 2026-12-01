# MediSync

A full-stack personal health dashboard for tracking health metrics, medicines, doctors, prescriptions, medical reports, lifestyle scores, blood donor requests, and AI-assisted health summaries.

## Tech Stack

- **Frontend (`client/`)**: React 19, Vite 7, React Router 7, Tailwind CSS v4, Chart.js (`react-chartjs-2`), Lucide React, React Icons, jsPDF + html2canvas.
- **Backend (`server/`)**: Node.js (ESM), Express 5, Mongoose 9 (MongoDB), Zod validation, JWT (`jsonwebtoken`), `bcryptjs`, Google Gemini (`@google/genai`), Cloudinary, PDFKit, Nodemailer, `node-cron`.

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
- Gmail app credentials (`GMAIL_USER`, `GMAIL_APP_PASSWORD`) for emergency/email notifications

## Environment Variables

### `server/.env`

- `PORT` (defaults to `5000`)
- `MONGO_URI`
- `JWT_SECRET`
- `FIELD_ENCRYPTION_KEY` (optional, recommended 32-byte hex/base64 key for AES-256-GCM field encryption; falls back to HKDF-derived `JWT_SECRET`)
- `CLIENT_URL` (comma-separated allowed frontend origins for CORS)
- `GEMINI_API_KEY`
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

### `client/.env`

- `VITE_API_URL`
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
- **Health Tracking (BP, Diabetes, Weight, BMI)**: `/api/health`
- **Medicines & Prescriptions & Reports**: `/api/medicines`, `/api/prescriptions`, `/api/reports`
- **Doctors Registry**: `/api/doctors`
- **Lifestyle Assessment**: `/api/lifestyle`
- **Blood Search & Requests**: `/api/blood`
- **Dashboard, AI Assistant & PDF Export**: `/api/dashboard`, `/api/ai`, `/api/export`

## Git Workflow

- `main` is kept clean and untouched by direct commits.
- All changes are developed on short-lived branches, merged via Pull Request into `main`, and deleted after merge.
