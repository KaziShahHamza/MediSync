# MediSync Architecture

## 1. Runtime & Layering

MediSync runs as a single React SPA (`client/`) talking via `fetch()` to a single Express 5 API (`server/`) backed by MongoDB:

```text
React Page / Component
  → Context or Hook (client/src/context/, client/src/hooks/)
  → fetch() with Authorization: Bearer <token>
  → Express Route (server/routes/*.routes.js)
  → Middleware (auth.js, validate.js, bloodRequestAuth.js, aiChatValidation.js)
  → Controller (server/controllers/)
  → Service (server/services/)
  → Mongoose Model (server/models/) → MongoDB
```

## 2. Frontend Architecture

- **Entry & Providers**: `client/src/main.jsx` mounts `client/src/App.jsx`, which nests `AuthProvider`, `LifestyleProvider`, `ProfileProvider`, `MedicineProvider`, `PrescriptionProvider`, `ReportProvider`, `DoctorProvider`, and `ChatbotProvider` inside `BrowserRouter`.
- **Routing**: Public routes (`/`, `/login`, `/signup`, `/lifestyle`, `/blood-search`, `/blood-request`) and `ProtectedRoute`-guarded routes (`/dashboard`, `/medicines`, `/health`, `/prescriptions`, `/reports`, `/doctors`, `/profile`, `/settings`, `/assistant`).
- **Styling**: `client/src/index.css` imports Tailwind CSS v4 plus 13 modular stylesheets under `client/src/styles/` (`core/`, `layout/`, `components/`, `utilities/`), with design tokens in `client/src/styles/core/variables.css`.

## 3. Backend Architecture

- **Bootstrap**: `server/server.js` connects to `MONGO_URI` and mounts 12 route prefixes: `/api/dashboard`, `/api/ai`, `/api/export`, `/api/medicines`, `/api/auth`, `/api/health`, `/api/profile`, `/api/prescriptions`, `/api/doctors`, `/api/reports`, `/api/lifestyle`, `/api/blood`.
- **Controllers & Services**: Route handlers delegate to `server/controllers/` and `server/services/` (including `blood/` and `medicine/` subpackages).
- **Prompts & PDF**: AI prompts live in `server/prompts/`; server-side PDF sections live in `server/utils/pdf/sections/`.
- **Validation**: `server/middlewares/validate.js` runs Zod schemas from `server/validators/` on `auth`, `blood`, `medicine`, and `profile` routes.

## 4. External Integrations

- **Cloudinary**: Browser uploads images directly to Cloudinary and sends `secure_url` (`imageUrl`) to the API.
- **Google Gemini (`@google/genai`)**: Generates dashboard health summaries (`aiSummaryService.js`), medical document summaries (`medicalDocumentAiService.js`), and AI assistant responses (`aiChatService.js`, `aiChatMessageService.js`).
- **Nodemailer**: Sends emergency/alert emails (`emergencyEmailService.js`).

## 5. Known Architectural Improvement Areas

- Centralize `fetch()` + `localStorage` token handling into a shared API client.
- Revalidate auth sessions on startup (`/api/auth/me`) or move JWTs to `httpOnly` cookies.
- Unify PDF generation (currently both `pdfkit` on the server and `jspdf`+`html2canvas` on the client).
- Add automated unit/integration tests for scoring, calculations, and ownership-scoped routes.
