# MediSync Master Stabilization, Security, Feature & Design Plan

This document tracks the prioritized roadmap for **MediSync**, ordered from **Critical & Low-Token** tasks at the top to **Design & Optional Heavy-Token** tasks at the bottom. Any new chat can pick up from the next unchecked phase.

> See [docs/WORKFLOW_AND_COMMIT_PLAN.md](docs/WORKFLOW_AND_COMMIT_PLAN.md) for the **commit-by-commit & PR plan (#7–#14)**, how `.agents/` skills/subagents/CI operate, **model & effort recommendations (`Neon`, `Hydrogen`, `Carbon`)**, and **when to start new chats**.

## Agreed Decisions & Constraints

- **Stack & TypeScript**: Keep **React 19 + Vite + Express 5 + Mongoose 9** (no Next.js). Adopt **TypeScript incrementally** (`allowJs: true`) in Phase 10—core contracts first, then slices gradually.
- **Production environment**: Frontend on **Vercel**, Backend on **Render** (`512 MB` RAM—no headless Chromium on server), DB on **MongoDB Atlas**, AI via **Gemini API**, Email via **Nodemailer (Gmail)**.
- **Git & PR workflow**: Never commit directly to `main`. Use one short-lived branch per phase off `main`, make focused commits on that branch, open **one PR only when the full phase is complete**, and delete the branch after merge (max 1–3 active branches).
- **Code & file-size standard**: Follow [AGENTS.md](AGENTS.md) (`// <filepath>` line 1, 2–3 line `//` summary, `//` comments only in JS/JSX/TS/TSX, and **<350 lines** per file).

---

## Completed Phases (0 – 4.1)

- [x] **Phase 0 — Git Hygiene & Initial Scaffolding**: Created `AGENTS.md`, `README.md`, `plan.md`, `figma/`, and pruned 12 stale branches (PR #1).
- [x] **Phase 1 & 2 — Baseline Audit & Lint Fixes**: Fixed all 23 ESLint errors and 2 warnings; verified `lint`, `build`, and `node --check` (PR #2).
- [x] **Phase 3 — Dead Code Cleanup**: Removed unreferenced `bloodDonorService.js` and `districtsData_2.js` (PR #3).
- [x] **Phase 3.5 — Validation Merge**: Merged `auth`, `blood`, `medicine`, and `profile` Zod/form validation from `feature` and deleted `feature` (PR #4).
- [x] **Phase 4 & 4.1 — Docs, CI & `.agents/`**: Synced `docs/*.md`, added `.github/workflows/ci.yml`, created `.agents/` plugin/skills/subagents, and fixed `SKILL.md` YAML frontmatter (PR #5, PR #6).

---

## Active & Upcoming Phases (Ordered: Critical/Easy → Design → Optional/Heavy)

### Phase 5 — Server Security, SSRF Fix & Full Input Validation (`fix/server-security-and-zod` | Critical · Easy · Low Token)
- [x] **Close SSRF & DoS in `server/services/medicalDocumentAiService.js`**: Whitelist HTTPS `res.cloudinary.com`, add request timeout, and cap `maxContentLength` / `maxBodyLength` before `axios.get(imageUrl)`.
- [ ] **Express hardening in `server/server.js`**: Add `helmet`, `app.set("trust proxy", 1)`, strict `cors` (`CLIENT_URL` + localhost, `credentials: true`), `express.json({ limit: "100kb" })`, MongoDB `$`/`.` operator sanitization, and `express-rate-limit` on auth & AI endpoints.
- [ ] **Complete input validation**: Add server Zod schemas (`health`, `doctor`, `prescription`, `report`, `lifestyle`) + matching client form validation.

### Phase 6 — `httpOnly` Cookie Auth, Field Encryption & `apiClient` (`feat/cookie-auth-and-encryption` | Critical · Medium · Low–Med Token)
- [ ] **Cookie auth & JWT expiry**: Add `expiresIn: "7d"` in `authService.js`, issue `httpOnly; Secure; SameSite=Lax` cookies, and add `GET /api/auth/me` + `POST /api/auth/logout`.
- [ ] **First-party proxy & `apiClient`**: Add `client/vercel.json` (`/api/:path*` rewrite to Render) + Vite `server.proxy`, and replace all 40 raw `fetch()` + `localStorage` calls with `client/src/utils/apiClient.js`.
- [ ] **Sensitive field encryption**: Encrypt non-queried private medical text fields (`allergies`, `surgeries`, `notes`, `aiSummary`) with backwards-compatible `AES-256-GCM` (`node:crypto`) while keeping searchable donor fields (`bloodGroup`, `location`) queryable under Atlas encryption-at-rest.

### Phase 7 — Quick Wins: Speed, Image Compression, AI Bangla Toggle & Analytics (`perf/speed-bangla-ai-analytics` | High · Easy · Low Token)
- [ ] **Bundle speed**: Convert page imports in `App.jsx` to `React.lazy()` + `<Suspense>`, dynamically `import()` `jspdf`/`html2canvas`, split `chart.js` in `vite.config.js`, and compress `1.35 MB` `icon_3.png`.
- [ ] **Client-side image compression before Cloudinary**: Add zero-dependency browser Canvas compression + unified `uploadToCloudinary.js` (`1800px @ 0.82` for Prescriptions/Reports so OCR stays sharp, `1200px @ 0.80` for Medicines, `512px @ 0.80` for Profile Photos—shrinking 10 MB 4K uploads to ~250–350 KB).
- [ ] **AI Bangla response toggle**: Add `EN | বাংলা` language option to Dashboard AI Summary (`aiHealthSummaryPrompt.js`), Prescription/Report OCR (`medicalDocumentPrompts.js`), and AI Chat header (`aiChatPrompt.js` already supports Bangla/Banglish).
- [ ] **Visitor & speed analytics**: Add `@vercel/analytics` + `@vercel/speed-insights` and optional Google Analytics 4 (`VITE_GA_MEASUREMENT_ID`) for referrer/traffic source tracking.

### Phase 8 — Auth Expansion: OTP Reset, Google Login & Demo/Guest Modes (`feat/auth-google-otp-demo` | High · Easy–Med · Med Token)
- [ ] **Update & Forgot Password**: Add authenticated Change Password in Settings + Forgot Password via 6-digit SHA-256 hashed email OTP (10-min expiry, max 5 attempts via Nodemailer).
- [ ] **Login with Google**: Add `@react-oauth/google` + `google-auth-library` `verifyIdToken` (`POST /api/auth/google`), making `User.password` optional when `googleId` is linked.
- [ ] **Demo Personas & Guest Session**:
  - Seed **3–5 Read-Only Demo Personas** (`role: "demo"`, mutation-blocking middleware on non-`GET` routes).
  - Add **2-hour Writable Guest Session** (`role: "guest"`, IP rate-limited, `node-cron` expiry cleanup of user + owned records, and Cloudinary/Gemini quota guard to prevent bot abuse).
- [ ] Update `README.md` with new auth, demo, and env var docs.

### Phase 9 — PWA & Vitest + Supertest Suite (`feat/pwa-and-test-suite` | High · Easy–Med · Low–Med Token)
- [ ] **PWA**: Configure `vite-plugin-pwa` (installable manifest, icons, offline static app shell, and strict `NetworkOnly` rule on `/api/*` so private medical JSON is never cached).
- [ ] **Automated tests**: Add Vitest unit tests (`lifestyleScoring`, `healthCalculations`, Zod validators, AES-256-GCM helper) + Supertest route tests (`401` auth, `req.userId` isolation, `demo` read-only guard) in `.github/workflows/ci.yml`.

### Phase 10 — Incremental TypeScript Foundation (`feat/ts-foundation` | Medium · Medium · Med Token)
- [ ] Add `tsconfig.json` (`allowJs: true`, `strict: true`) + `tsc --noEmit` CI check in `server/` and `client/`.
- [ ] Convert high-leverage contracts first (`server/validators/*.ts` with `z.infer`, `middlewares/*.ts`, `models/*.ts`, `apiClient.ts`), then convert feature slices gradually.

### Phase 11 — Desktop/Mobile UI/UX Redesign, Dark Mode, Motion & Exports (`feat/ui-redesign-*` | Design Last · Med–Hard · Med–Heavy Token)
- [ ] **UI/UX + Dark Mode + Motion**: Propose PNG mockups in `figma/pages/` per slice; upon approval, update desktop/mobile layouts alongside semantic Light/Dark CSS variables (`[data-theme="dark"]` in `variables.css`, Light default) and lightweight `motion/react` (`LazyMotion`, `prefers-reduced-motion`).
- [ ] **PDF & Emergency Card redesign**: Refresh server `pdfkit` Health Report (`server/utils/pdf/`) and client Emergency Card (`client/src/utils/emergencyCard/`) with `NotoSansBengali` typography to match the updated UI.
- [ ] **Final `README.md` showcase**: Add updated screenshots, demo login guide, and security/architecture highlights.

### Phase 12 — Optional End-of-Roadmap Enhancements (`feat/*` | Optional · Med–Hard · Med–Heavy Token)
- [ ] **Image-to-Form Fill (Optional)**: Server-side Gemini Structured JSON extraction for **Prescription → Medicine Form** and **Lab Report → Health Log Form** (using compressed images, rate-limited, with mandatory user review before saving).
- [ ] **Incremental TanStack Query (Optional)**: Adopt `@tanstack/react-query` per feature hook on top of `apiClient` where caching/optimistic updates help most.
- [ ] **Full Website Bangla Toggle (`i18n`, Optional)**: Extract UI copy across 153 client files with `react-i18next` (`en` / `bn` dictionaries)—deferred to very end due to high token cost.

---

## Commit & PR Log

| Phase | Branch | Key Commits | PR | Status |
| ----- | ------ | ----------- | -- | ------ |
| Phase 0 (Initial setup & branch cleanup) | `docs/initial-plan-and-guides` | `3b80e44`, `b03687a` | [#1](https://github.com/KaziShahHamza/MediSync/pull/1) | Merged |
| Phase 1–2 (Baseline audit & lint fixes) | `fix/baseline-and-lint` | `c801ec3` | [#2](https://github.com/KaziShahHamza/MediSync/pull/2) | Merged |
| Phase 3 (Dead code cleanup) | `chore/cleanup-dead-code` | `a1957b1` | [#3](https://github.com/KaziShahHamza/MediSync/pull/3) | Merged |
| Phase 3.5 (Port `feature` Zod validation) | `feat/merge-zod-validation` | `c0089c3` | [#4](https://github.com/KaziShahHamza/MediSync/pull/4) | Merged |
| Phase 4 (Docs, CI & customizations) | `docs/ci-and-agents-setup` | `bcb133d` | [#5](https://github.com/KaziShahHamza/MediSync/pull/5) | Merged |
| Phase 4.1 (`SKILL.md` frontmatter & `docs/` rename) | `fix/skill-frontmatter-and-docs-dir` | `63ad4e4` | [#6](https://github.com/KaziShahHamza/MediSync/pull/6) | Merged |
| Phase 5 (Server security, SSRF & full Zod) | `fix/server-security-and-zod` | `69f25b3`, `d6d4f13`, workflow & commit guide (in progress) | Planned: #7 | In Progress |
| Phase 6 (`httpOnly` cookies, AES-256 & `apiClient`) | `feat/cookie-auth-and-encryption` | 4 planned commits (see workflow guide) | Planned: #8 | Pending |
| Phase 7 (Speed, AI Bangla toggle & Analytics) | `perf/speed-bangla-ai-analytics` | 4 planned commits (see workflow guide) | Planned: #9 | Pending |
| Phase 8 (OTP reset, Google Login, Demo & Guest) | `feat/auth-google-otp-demo` | 4 planned commits (see workflow guide) | Planned: #10 | Pending |
| Phase 9 (PWA & Vitest + Supertest suite) | `feat/pwa-and-test-suite` | 4 planned commits (see workflow guide) | Planned: #11 | Pending |
| Phase 10 (Incremental TypeScript foundation) | `feat/ts-foundation` | 4 planned commits (see workflow guide) | Planned: #12 | Pending |
| Phase 11 (UI/UX + Motion + PDF/Card + README) | `feat/ui-redesign-*` (3–4 slice PRs) | Slice commits per page group | Planned: #13a–d | Pending |
| Phase 12 (Optional: TanStack Query & Full Bangla UI) | `feat/*` | Optional slice commits | Planned: #14+ | Optional |
