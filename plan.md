# MediSync Master Stabilization, Security, Feature & Design Plan

This document tracks the prioritized roadmap for **MediSync**, ordered from **Critical & Low-Token** tasks at the top to **Design & Optional Heavy-Token** tasks at the bottom. Any new chat can pick up from the next unchecked phase.

> See [docs/WORKFLOW_AND_COMMIT_PLAN.md](docs/WORKFLOW_AND_COMMIT_PLAN.md) for the **commit-by-commit & PR plan (#7–#14)**, how `.agents/` skills/subagents/CI operate, **model & effort recommendations (`Neon`, `Hydrogen`, `Carbon`)**, and **when to start new chats**.

## Agreed Decisions & Constraints

- **Stack & TypeScript**: Keep **React 19 + Vite + Express 5 + Mongoose 9** (no Next.js). Adopt **TypeScript incrementally** (`allowJs: true`) in Phase 11 for the **~35 core contract files** first (validators, middlewares, models, `apiClient` + types), keeping full 257-file `.ts`/`.tsx` migration optional in Phase 12 *after* UI redesign.
- **Production environment**: Frontend on **Vercel**, Backend on **Render** (`512 MB` RAM—no headless Chromium; outbound SMTP ports blocked on Free Tier), DB on **MongoDB Atlas**, AI via **Gemini API**, Transactional Email over HTTPS via **Resend API + Brevo HTTPS fallback** (works on Render Free Tier without requiring a paid custom domain).
- **Git, Branch & Release Tagging**: Never commit directly to `main`. Keep **1–2 active branches** (`main` + 1 short-lived phase branch, deleted after merge). Make **short focused commits (~2–5 mins / <10 files per commit, pausing after every commit)**, open **one PR only when the full phase/slice is complete**, and cut annotated Git release tags on `main` at major milestones (`v0.5.0`–`v0.8.0` backfilled; upcoming: `v0.9.0` after all of Phase 9 merges, `v0.10.0` after Phase 10, `v1.0.0` after Phase 11).
- **Code & file-size standard**: Follow [AGENTS.md](AGENTS.md) (`// <filepath>` line 1, 2–3 line `//` summary, `//` comments only in JS/JSX/TS/TSX, and **<350 lines** per file).

---

## Completed Phases (0 – 6)

- [x] **Phase 0 — Git Hygiene & Initial Scaffolding**: Created `AGENTS.md`, `README.md`, `plan.md`, `figma/`, and pruned 12 stale branches (PR #1).
- [x] **Phase 1 & 2 — Baseline Audit & Lint Fixes**: Fixed all 23 ESLint errors and 2 warnings; verified `lint`, `build`, and `node --check` (PR #2).
- [x] **Phase 3 — Dead Code Cleanup**: Removed unreferenced `bloodDonorService.js` and `districtsData_2.js` (PR #3).
- [x] **Phase 3.5 — Validation Merge**: Merged `auth`, `blood`, `medicine`, and `profile` Zod/form validation from `feature` and deleted `feature` (PR #4).
- [x] **Phase 4 & 4.1 — Docs, CI & `.agents/`**: Synced `docs/*.md`, added `.github/workflows/ci.yml`, created `.agents/` plugin/skills/subagents, and fixed `SKILL.md` YAML frontmatter (PR #5, PR #6).
- [x] **Phase 5 — Server Security, SSRF Fix & Full Input Validation**: Closed SSRF/DoS, hardened Express (`helmet`, strict `cors`, `100kb` JSON limit, NoSQL key sanitization, rate limits), and completed Zod + client validation (PR #7).
- [x] **Phase 6 — `httpOnly` Cookie Auth, Field Encryption & `apiClient`**: Added 7d JWT `httpOnly` cookies (`/api/auth/me`, `/api/auth/logout`), Vercel/Vite `/api` proxy + `apiClient.js`, and backwards-compatible `AES-256-GCM` encryption (PR #8).

---

## Active & Upcoming Phases (Sequential Order: `7 → 8 → 9 (UI-First) → 10 → 11 → 12`)

> **UI-First & Balanced-Token Policy**: Security & auth foundations (Phases 5–6) are complete. Next we finish **Speed/Analytics (Phase 7)**, **Email/OTP/Google/Demo (Phase 8)**, and **UI/UX + Dark Mode (Phase 9)** so the full site is usable and polished before **PWA + Tests (Phase 10)** and **Incremental TypeScript (Phase 11)**. See [docs/WORKFLOW_AND_COMMIT_PLAN.md](docs/WORKFLOW_AND_COMMIT_PLAN.md) for the **Neon / Hydrogen / targeted Carbon (Medium)** model & effort guide.

### Phase 7 — Quick Wins: Speed, Image Compression, AI Bangla Toggle & Analytics (`perf/speed-bangla-ai-analytics` | High · Easy · Low Token)
- [x] **Bundle speed**: Convert page imports in `App.jsx` to `React.lazy()` + `<Suspense>`, dynamically `import()` `jspdf`/`html2canvas`, split `chart.js` in `vite.config.js`, and compress `1.35 MB` `icon_3.png`.
- [x] **Client-side image compression before Cloudinary**: Add zero-dependency browser Canvas compression + unified `uploadToCloudinary.js` (`1800px @ 0.82` for Prescriptions/Reports so OCR stays sharp, `1200px @ 0.80` for Medicines, `512px @ 0.80` for Profile Photos—shrinking 10 MB 4K uploads to ~250–350 KB).
- [x] **AI Bangla response toggle**: Add `EN | বাংলা` language option to Dashboard AI Summary (`aiHealthSummaryPrompt.js`), Prescription/Report OCR (`medicalDocumentPrompts.js`), and AI Chat header (`aiChatPrompt.js` already supports Bangla/Banglish).
- [x] **Visitor & speed analytics**: Add **Google Analytics 4 (`VITE_GA_MEASUREMENT_ID`) with automatic React Router SPA route-change tracking** alongside `@vercel/analytics` + `@vercel/speed-insights`.

### Phase 8 — HTTPS Email (`Resend` + `Brevo`), OTP Reset, Google Login & Demo/Guest Modes (`feat/auth-google-otp-demo` | High · Easy–Med · Low–Med Token)
- [x] **HTTPS Transactional Email (`Resend` + `Brevo` fallback)**: Replace Nodemailer Gmail SMTP (blocked on Render Free Tier) with a unified HTTPS `emailService.js` using **Resend API** for verified recipients/domains + **Brevo HTTPS API fallback** so OTPs and Emergency Alerts work for all users without requiring a custom domain.
- [x] **Update & Forgot Password**: Add authenticated Change Password in Settings + Forgot Password via 6-digit SHA-256 hashed email OTP (10-min expiry, max 5 attempts).
- [x] **Login with Google**: Add `@react-oauth/google` + `google-auth-library` `verifyIdToken` (`POST /api/auth/google`), making `User.password` optional when `googleId` is linked.
- [x] **Demo Personas & Guest Session**:
  - Seed **3–5 Read-Only Demo Personas** (`role: "demo"`, mutation-blocking middleware on non-`GET` routes).
  - Add **2-hour Writable Guest Session** (`role: "guest"`, IP rate-limited, `node-cron` expiry cleanup of user + owned records, and Cloudinary/Gemini quota guard to prevent bot abuse).
- [x] Update `README.md` with Resend/Brevo, Google/OTP, demo, and env var docs.

### Phase 9 — Desktop/Mobile UI/UX Redesign, Dark Mode, Motion & Exports (`feat/ui-redesign-*` | UI-First · Med · Low–Med Token)
- [x] **UI/UX + Dark Mode + Motion (Direct Live-Review Workflow, JS/JSX)**: Skip Figma/PNG/HTML preview mockups to save tokens—edit real pages directly on each slice branch, preview live in `npm run dev`, apply requested tweaks, and commit once approved.
  - **Palette & Dark Mode**: Royal Blue (`#2563EB`), Sky Blue (`#38BDF8`), Ice Blue (`#F0F9FF`), Dark Charcoal (`#1E293B`), and Warm Coral (`#F43F5E`) mapped to semantic Light/Dark CSS variables (`[data-theme="dark"]` in `variables.css` with `#0F172A` / `#1E293B` dark surfaces; Light default, `localStorage` persisted, toggled in Navbar & Settings).
  - **Minimal Motion, Gradients & Mobile Nav**: Add lightweight `motion/react` (`LazyMotion` + `domAnimation`, respecting `prefers-reduced-motion`), restrained Royal Blue → Sky Blue gradients (`#2563EB` → `#0EA5E9`/`#38BDF8`) on primary CTAs/key metrics, independent layout rethinking where cleaner structures fit better (without overusing gradients/motion), and a mobile sticky header + bottom tab bar (`Dashboard`, `Health`, `Medicines`, `AI`, `More`) + slide-over drawer.
- [x] **Client-side A4 Print/PDF Exports (Zero Server PDF Load)**: Remove legacy server `pdfkit` (`server/utils/pdf/`) and legacy `html2canvas`/`jsPDF` Emergency Card (`client/src/utils/emergencyCard/`). Serve a lightweight JSON payload from `/api/export/health-report`, and build two brand-new client-side **A4 white-paper print/PDF views** (`@page { size: A4; }` + `window.print()`): a strictly **1-page clinical Health Report** (no images, no AI summary—doctor-focused data only) and a **printable Front/Back Emergency Card** (Warm Coral urgent accents + 1:1 photo + cut guides).

### Phase 10 — Bug Fixes, Full Input Validation, PWA, Full Test Suite (Unit + Integration + E2E) & README (`feat/fixes-validation-tests-pwa` | High · Med · Low–Med Token)
- [ ] **Production Bug Fixes (Vercel + Render)**: Diagnose and fix deployed Vercel login issues (cookie/proxy/CORS) and missing Demo users on the deployed site, plus any UI/flow bugs found during QA.
- [ ] **Full Input Field Validation Audit**: Add consistent client-side + server-side validation with clear inline error messages to every form and input field across the entire app.
- [ ] **PWA**: Configure `vite-plugin-pwa` (installable manifest, icons, offline static app shell, and strict `NetworkOnly` rule on `/api/*` so private medical JSON is never cached).
- [ ] **Automated Test Suite (Unit + Integration + E2E)**: Add Vitest unit tests (`lifestyleScoring`, `healthCalculations`, Zod validators, AES-256-GCM helper), Supertest integration/API tests (`401` auth, `req.userId` isolation, `demo` read-only guard), and Playwright E2E tests (auth, core health flows, print views) wired into `.github/workflows/ci.yml`.
- [ ] **Final `README.md` showcase** *(moved from Phase 9d)*: Add updated screenshots, demo login guide, and security/architecture highlights once all bugs are fixed.

### Phase 11 — Incremental TypeScript Foundation (`feat/ts-foundation` | Post-UI Type Safety · Medium · Low–Med Token)
- [ ] Add `tsconfig.json` (`allowJs: true`, `strict: true`), `tsx` dev/runtime support, and `tsc --noEmit` CI check in `server/` and `client/`.
- [ ] Convert the **~35 high-leverage contract files** across **6 short commits** (`server/validators/*.ts` with `z.infer`, `middlewares/*.ts` + security/email utils, `models/*.ts` in 2 batches, and `client/src/utils/apiClient.ts` + shared `types/*.ts`).

### Phase 12 — Optional End-of-Roadmap Enhancements (`feat/*` | Optional · Med–Hard · Low–Med Token)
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
| Phase 5 (Server security, SSRF & full Zod) | `fix/server-security-and-zod` | `67ae2bc`, `b07cbd9`, `0aa76e6`, `b9b297d` | [#7](https://github.com/KaziShahHamza/MediSync/pull/7) | Merged |
| Phase 6 (`httpOnly` cookies, AES-256 & `apiClient`) | `feat/cookie-auth-and-encryption` | `4103f3d`, `759b566`, `7c5c045`, `24a468e`, `d997235`, `a4b1597` | [#8](https://github.com/KaziShahHamza/MediSync/pull/8) | Merged |
| Roadmap Replan (UI-first & low-token tiers) | `docs/replan-roadmap-and-models` | `ce01064` | [#9](https://github.com/KaziShahHamza/MediSync/pull/9) | Merged |
| Phase 7 (Speed, AI Bangla toggle & GA4/Vercel Analytics) | `perf/speed-bangla-ai-analytics` | `2e65498`, `214a2be`, `78dc860`, `ef2c9e3` | [#12](https://github.com/KaziShahHamza/MediSync/pull/12) | Merged |
| Phase 8 (Resend/Brevo email, OTP, Google, Demo & Guest) | `feat/auth-google-otp-demo` | `4211fce`, `1be7790`, `d230535`, `3a308dd`, `0dad8d0` | [#13](https://github.com/KaziShahHamza/MediSync/pull/13) | Merged |
| Phase 9a (Theme, Motion, Navbar/Mobile/Footer, Home & Auth) | `feat/ui-foundation-and-home` | `9af6bd4`, `45df75c`, `3a975d3`, `d26cbf0` | [#15](https://github.com/KaziShahHamza/MediSync/pull/15) | Merged |
| Phase 9b (Dashboard, Health/Charts, Lifestyle & AI Assistant) | `feat/ui-dashboard-health-ai` | `70c217f`, `f1c7616`, `6003bae`, `d605edb` | [#17](https://github.com/KaziShahHamza/MediSync/pull/17) | Merged |
| Phase 9c–d (Records, Blood, Settings, Polish Pass, PDF & README) | `feat/ui-*` (3 remaining slice PRs) | 11 focused live-reviewed commits (JS/JSX) | Planned: #14c, #14c.5, #14d | In Progress (`v0.9.0` after all merge) |
| Phase 10 (PWA & Vitest + Supertest suite) | `feat/pwa-and-test-suite` | 4 short commits (see workflow guide) | Planned: #16 | Pending (`v0.10.0`) |
| Phase 11 (Incremental TypeScript foundation — ~35 files) | `feat/ts-foundation` | 7 short commits (see workflow guide) | Planned: #17 | Pending (`v1.0.0`) |
| Phase 12 (Optional: Form Fill, Query, Full TS & `i18n`) | `feat/*` | Optional slice commits | Planned: #17+ | Optional |
