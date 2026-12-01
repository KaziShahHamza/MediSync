# MediSync Master Stabilization, Security, Feature & Design Plan

This document tracks the prioritized roadmap for **MediSync**, ordered from **Critical & Low-Token** tasks at the top to **Design & Optional Heavy-Token** tasks at the bottom. Any new chat can pick up from the next unchecked phase.

> See [docs/WORKFLOW_AND_COMMIT_PLAN.md](docs/WORKFLOW_AND_COMMIT_PLAN.md) for the **commit-by-commit & PR plan (#7–#14)**, how `.agents/` skills/subagents/CI operate, **model & effort recommendations (`Neon`, `Hydrogen`, `Carbon`)**, and **when to start new chats**.

## Agreed Decisions & Constraints

- **Stack & TypeScript**: Keep **React 19 + Vite + Express 5 + Mongoose 9** (no Next.js). Adopt **TypeScript incrementally** (`allowJs: true`) in Phase 10 for the **~35 core contract files** first (validators, middlewares, models, `apiClient` + types), keeping full 257-file `.ts`/`.tsx` migration optional in Phase 12 *after* UI redesign.
- **Production environment**: Frontend on **Vercel**, Backend on **Render** (`512 MB` RAM—no headless Chromium; outbound SMTP ports blocked on Free Tier), DB on **MongoDB Atlas**, AI via **Gemini API**, Transactional Email over HTTPS via **Resend API + Brevo HTTPS fallback** (works on Render Free Tier without requiring a paid custom domain).
- **Git & PR workflow**: Never commit directly to `main`. Use one short-lived branch per phase off `main`, make **short focused commits (~2–5 mins / <10 files per commit, pausing after every commit)**, open **one PR only when the full phase is complete**, and delete the branch after merge (max 1–3 active branches).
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
- [x] **Express hardening in `server/server.js`**: Add `helmet`, `app.set("trust proxy", 1)`, strict `cors` (`CLIENT_URL` + localhost, `credentials: true`), `express.json({ limit: "100kb" })`, MongoDB `$`/`.` operator sanitization, and `express-rate-limit` on auth & AI endpoints.
- [x] **Complete input validation**: Add server Zod schemas (`health`, `doctor`, `prescription`, `report`, `lifestyle`) + matching client form validation.

### Phase 6 — `httpOnly` Cookie Auth, Field Encryption & `apiClient` (`feat/cookie-auth-and-encryption` | Critical · Medium · Low–Med Token)
- [x] **Cookie auth & JWT expiry**: Add `expiresIn: "7d"` in `authService.js`, issue `httpOnly; Secure; SameSite=Lax` cookies, and add `GET /api/auth/me` + `POST /api/auth/logout`.
- [x] **First-party proxy & `apiClient`**: Add `client/vercel.json` (`/api/:path*` rewrite to Render) + Vite `server.proxy`, and replace all 40 raw `fetch()` + `localStorage` calls with `client/src/utils/apiClient.js`.
- [x] **Sensitive field encryption**: Encrypt non-queried private medical text fields (`allergies`, `surgeries`, `notes`, `aiSummary`) with backwards-compatible `AES-256-GCM` (`node:crypto`) while keeping searchable donor fields (`bloodGroup`, `location`) queryable under Atlas encryption-at-rest.

### Phase 7 — Quick Wins: Speed, Image Compression, AI Bangla Toggle & Analytics (`perf/speed-bangla-ai-analytics` | High · Easy · Low Token)
- [ ] **Bundle speed**: Convert page imports in `App.jsx` to `React.lazy()` + `<Suspense>`, dynamically `import()` `jspdf`/`html2canvas`, split `chart.js` in `vite.config.js`, and compress `1.35 MB` `icon_3.png`.
- [ ] **Client-side image compression before Cloudinary**: Add zero-dependency browser Canvas compression + unified `uploadToCloudinary.js` (`1800px @ 0.82` for Prescriptions/Reports so OCR stays sharp, `1200px @ 0.80` for Medicines, `512px @ 0.80` for Profile Photos—shrinking 10 MB 4K uploads to ~250–350 KB).
- [ ] **AI Bangla response toggle**: Add `EN | বাংলা` language option to Dashboard AI Summary (`aiHealthSummaryPrompt.js`), Prescription/Report OCR (`medicalDocumentPrompts.js`), and AI Chat header (`aiChatPrompt.js` already supports Bangla/Banglish).
- [ ] **Visitor & speed analytics**: Add **Google Analytics 4 (`VITE_GA_MEASUREMENT_ID`) with automatic React Router SPA route-change tracking** alongside `@vercel/analytics` + `@vercel/speed-insights`.

### Phase 8 — HTTPS Email (`Resend` + `Brevo`), OTP Reset, Google Login & Demo/Guest Modes (`feat/auth-google-otp-demo` | High · Easy–Med · Med Token)
- [ ] **HTTPS Transactional Email (`Resend` + `Brevo` fallback)**: Replace Nodemailer Gmail SMTP (blocked on Render Free Tier) with a unified HTTPS `emailService.js` using **Resend API** for verified recipients/domains + **Brevo HTTPS API fallback** so OTPs and Emergency Alerts work for all users without requiring a custom domain.
- [ ] **Update & Forgot Password**: Add authenticated Change Password in Settings + Forgot Password via 6-digit SHA-256 hashed email OTP (10-min expiry, max 5 attempts).
- [ ] **Login with Google**: Add `@react-oauth/google` + `google-auth-library` `verifyIdToken` (`POST /api/auth/google`), making `User.password` optional when `googleId` is linked.
- [ ] **Demo Personas & Guest Session**:
  - Seed **3–5 Read-Only Demo Personas** (`role: "demo"`, mutation-blocking middleware on non-`GET` routes).
  - Add **2-hour Writable Guest Session** (`role: "guest"`, IP rate-limited, `node-cron` expiry cleanup of user + owned records, and Cloudinary/Gemini quota guard to prevent bot abuse).
- [ ] Update `README.md` with Resend/Brevo, Google/OTP, demo, and env var docs.

### Phase 9 — PWA & Vitest + Supertest Suite (`feat/pwa-and-test-suite` | High · Easy–Med · Low–Med Token)
- [ ] **PWA**: Configure `vite-plugin-pwa` (installable manifest, icons, offline static app shell, and strict `NetworkOnly` rule on `/api/*` so private medical JSON is never cached).
- [ ] **Automated tests**: Add Vitest unit tests (`lifestyleScoring`, `healthCalculations`, Zod validators, AES-256-GCM helper) + Supertest route tests (`401` auth, `req.userId` isolation, `demo` read-only guard) in `.github/workflows/ci.yml`.

### Phase 10 — Incremental TypeScript Foundation (`feat/ts-foundation` | Medium · Medium · Med Token)
- [ ] Add `tsconfig.json` (`allowJs: true`, `strict: true`), `tsx` dev/runtime support, and `tsc --noEmit` CI check in `server/` and `client/`.
- [ ] Convert the **~35 high-leverage contract files** across **6 short commits** (`server/validators/*.ts` with `z.infer`, `middlewares/*.ts` + security/email utils, `models/*.ts` in 2 batches, and `client/src/utils/apiClient.ts` + shared `types/*.ts`).

### Phase 11 — Desktop/Mobile UI/UX Redesign, Dark Mode, Motion & Exports (`feat/ui-redesign-*` | Design Last · Med–Hard · Med–Heavy Token)
- [ ] **UI/UX + Dark Mode + Motion**: Propose PNG mockups in `figma/pages/` per slice; upon approval, update desktop/mobile layouts in **2-page short commits** alongside semantic Light/Dark CSS variables (`[data-theme="dark"]` in `variables.css`, Light default) and lightweight `motion/react` (`LazyMotion`, `prefers-reduced-motion`).
- [ ] **PDF & Emergency Card redesign**: Refresh server `pdfkit` Health Report (`server/utils/pdf/`) and client Emergency Card (`client/src/utils/emergencyCard/`) with `NotoSansBengali` typography to match the updated UI.
- [ ] **Final `README.md` showcase**: Add updated screenshots, demo login guide, and security/architecture highlights.

### Phase 12 — Optional End-of-Roadmap Enhancements (`feat/*` | Optional · Med–Hard · Med–Heavy Token)
- [ ] **Image-to-Form Fill (Optional)**: Server-side Gemini Structured JSON extraction for **Prescription → Medicine Form** and **Lab Report → Health Log Form** (using compressed images, rate-limited, with mandatory user review before saving).
- [ ] **Incremental TanStack Query (Optional)**: Adopt `@tanstack/react-query` per feature hook on top of `apiClient` where caching/optimistic updates help most.
- [ ] **Full 257-File TypeScript Migration (Optional)**: Convert remaining server services/controllers and client JSX slices to `.ts`/`.tsx` *after* UI redesign stabilizes (~8 files per commit).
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
| Phase 5 (Server security, SSRF & full Zod) | `fix/server-security-and-zod` | `67ae2bc`, `b07cbd9`, `0aa76e6`, `b9b297d` | [#7](https://github.com/KaziShahHamza/MediSync/pull/7) | Complete (PR Open) |
| Phase 6 (`httpOnly` cookies, AES-256 & `apiClient`) | `feat/cookie-auth-and-encryption` | `4103f3d`, `759b566`, `7c5c045`, `24a468e`, `d997235` | [#8](https://github.com/KaziShahHamza/MediSync/pull/8) | Complete (PR Open) |
| Phase 7 (Speed, AI Bangla toggle & GA4/Vercel Analytics) | `perf/speed-bangla-ai-analytics` | 5 short commits (see workflow guide) | Planned: #9 | Pending |
| Phase 8 (Resend/Brevo email, OTP, Google, Demo & Guest) | `feat/auth-google-otp-demo` | 6 short commits (see workflow guide) | Planned: #10 | Pending |
| Phase 9 (PWA & Vitest + Supertest suite) | `feat/pwa-and-test-suite` | 4 short commits (see workflow guide) | Planned: #11 | Pending |
| Phase 10 (Incremental TypeScript foundation — ~35 files) | `feat/ts-foundation` | 7 short commits (see workflow guide) | Planned: #12 | Pending |
| Phase 11 (UI/UX + Motion + PDF/Card + README) | `feat/ui-redesign-*` (4 slice PRs) | 2-page short commits per slice | Planned: #13a–d | Pending |
| Phase 12 (Optional: Form Fill, Query, Full TS & `i18n`) | `feat/*` | Optional slice commits | Planned: #14+ | Optional |
