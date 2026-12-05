# MediSync Execution Playbook: Commits, PRs, Agents, CI & Model Guide

Companion execution guide to [plan.md](../plan.md). Lists every planned commit with its recommended **`(Model + Effort)`**, defines the mandatory handoff prompts, and explains how `.agents/` customizations and GitHub Actions CI operate.

---

## 1. Commit-by-Commit & PR Plan (Short 2–5 Min Commits + Model/Effort Guide)

**Mandatory Agent Handoff & Short-Commit Rules**:
- **Strictly 1 short commit per turn (~2–5 mins, <10 files)**: Never bundle multiple commits into a single turn.
- **After every commit**: Check off the completed commit (`- [x]`) in this file, then **always pause** (even if the next commit uses the exact same `Model + Effort`) and tell the user which **`(Model + Effort)`** the next commit uses.
- **After opening every Phase PR**: Tell the user to merge on GitHub, then **start a New Chat** with the first commit's **`(Model + Effort)`** of the next phase.

### Phase 5 — `fix/server-security-and-zod` → **PR #7**
- [x] 1. `docs: update plan.md, AGENTS.md, and workflow commit guide` — **(Carbon + High)**
- [x] 2. `fix(security): restrict medical document image fetches to HTTPS Cloudinary with timeout and size limits` — **(Carbon + Medium)**
- [x] 3. `feat(security): add helmet, strict CORS, body size limit, NoSQL key sanitization, and auth/AI rate limits` — **(Carbon + Medium)**
- [x] 4. `feat(validation): add Zod schemas and form validation for health and lifestyle` — **(Hydrogen + Medium)**
- [x] 5. `feat(validation): add Zod schemas and form validation for doctor, prescription, and report` — **(Hydrogen + Medium)**
- [x] 6. `docs(plan): mark Phase 5 complete and log commits for PR #7` — **(Neon + Low)** → *Open PR #7, then New Chat*

### Phase 6 — `feat/cookie-auth-and-encryption` → **PR #8**
- [x] 1. `feat(auth): add 7d JWT expiry, httpOnly cookie issuance, /api/auth/me, and /api/auth/logout` — **(Carbon + Medium)**
- [x] 2. `feat(client): add Vercel /api rewrite, Vite dev proxy, apiClient, and migrate auth, profile, and dashboard` — **(Hydrogen + Medium)**
- [x] 3. `feat(client): migrate medicines, doctors, prescriptions, reports, health, and lifestyle to apiClient` — **(Hydrogen + Medium)**
- [x] 4. `feat(client): migrate AI chat and blood request hooks to apiClient` — **(Hydrogen + Medium)**
- [x] 5. `feat(security): add backwards-compatible AES-256-GCM encryption for private medical text fields` — **(Carbon + High)**
- [x] 6. `docs: sync auth/encryption docs and mark Phase 6 complete for PR #8` — **(Neon + Low)** → *Open PR #8, then New Chat*

### Phase 7 — `perf/speed-bangla-ai-analytics` → **PR #12**
- [x] 1. `perf(client): lazy-load route pages, PDF export libraries, chart chunks, and compress icon_3.png` — **(Neon + Low)**
- [x] 2. `perf(upload): add client Canvas image compression (1800px/1200px/512px) and unified uploadToCloudinary helper` — **(Neon + Low)**
- [x] 3. `feat(ai): add English/Bangla language toggle for dashboard summary, document OCR, and AI chat` — **(Hydrogen + Low)**
- [x] 4. `feat(analytics): integrate Google Analytics 4 (SPA route tracking) plus Vercel Analytics and Speed Insights` — **(Hydrogen + Low)**
- [x] 5. `docs(plan): mark Phase 7 complete for PR #12` — **(Hydrogen + Low)** → *Open PR #12, then New Chat*

### Phase 8 — `feat/auth-google-otp-demo` → **PR #13**
- [x] 1. `feat(email): add Resend API + Brevo HTTPS fallback email service and migrate emergency alerts` — **(Hydrogen + Medium)**
- [x] 2. `feat(auth): add authenticated password update and 6-digit SHA-256 email OTP password reset` — **(Neon + Medium)**
- [x] 3. `feat(auth): add Google Identity Services login on client and verifyIdToken endpoint on server` — **(Neon + Medium)**
- [x] 4. `feat(demo): seed 3-5 read-only demo personas, mutation-blocking middleware, and login quick-pick` — **(Neon + Medium)**
- [x] 5. `feat(guest): add 2h writable guest sessions, node-cron expiry cleanup, and AI/upload quota guards` — **(Carbon + Medium)**
- [x] 6. `docs: update README.md with Resend/Brevo, Google/OTP, and demo docs and mark Phase 8 complete for PR #13` — **(Hydrogen + Low)** → *Open PR #13, then New Chat*

### Phase 9 — `feat/ui-redesign-<slice>` (Live-Review UI + Dark Mode + Motion + PDF, JS/JSX) → **PRs #14a–d**
*(Use 1 New Chat per slice PR. No Figma/PNG/HTML preview mockups—edit the real JS/JSX pages directly, let the user review live in `npm run dev`, apply any requested tweaks, and commit once approved. Palette: Royal Blue `#2563EB`, Sky Blue `#38BDF8`, Ice Blue `#F0F9FF`, Dark Charcoal `#1E293B`, Warm Coral `#F43F5E`; Dark Mode `[data-theme="dark"]` with `#0F172A`/`#1E293B` surfaces, Light default. Design direction: rethink page layouts independently where a cleaner structure fits better—e.g., tabbed workspaces—and use restrained Royal Blue → Sky Blue gradients on primary CTAs/key metrics + subtle `motion/react` transitions consistently across pages without overusing them.)*
- **PR #14a** (`feat/ui-foundation-and-home`):
  - [x] 1. `feat(theme): add semantic Light/Dark palette tokens, ThemeContext, and LazyMotion primitives` — **(Neon + Medium)**
  - [x] 2. `feat(ui): redesign Navbar, Footer, and mobile bottom-tab + drawer navigation` — **(Neon + Medium)**
  - [x] 3. `feat(ui): redesign Home landing page for desktop/mobile, dark mode, and subtle motion` — **(Neon + Low)**
  - [x] 4. `feat(ui): redesign Login, Signup, and Forgot Password pages` — **(Neon + Low)**
- **PR #14b** (`feat/ui-dashboard-health-ai`):
  - [x] 1. `feat(ui): redesign Dashboard layout, summary cards, and quick actions` — **(Neon + Low)**
  - [x] 2. `feat(ui): redesign Health tracking page and dark-mode-aware Chart.js visuals` — **(Neon + Low)**
  - [x] 3. `feat(ui): redesign Lifestyle Score assessment and breakdown views` — **(Neon + Low)**
  - [x] 4. `feat(ui): redesign AI Assistant chat interface and mobile drawer` — **(Neon + Low)**
- **PR #14c** (`feat/ui-records-blood-settings`):
  - [x] 1. `feat(ui): redesign Medicines and Doctors pages` — **(Neon + Low)**
  - [x] 2. `feat(ui): redesign Prescriptions and Reports pages` — **(Neon + Low)**
  - [x] 3. `feat(ui): redesign Blood Search and Blood Request pages (Warm Coral urgent accents)` — **(Neon + Low)**
  - [x] 4. `feat(ui): redesign Profile and Settings pages (including Appearance theme controls)` — **(Neon + Low)**
- **PR #14c.5 — Pre-Screenshot Polish Pass** (`feat/ui-polish-home-auth-dashboard`):
  - [x] 1. `feat(ui): polish Navbar, Footer, mobile nav, and theme/motion tokens for full gradient consistency` — **(Neon + Low)**
  - [x] 2. `feat(ui): refresh Home landing page with cohesive gradients, motion, and independent layout upgrades` — **(Neon + Low)**
  - [x] 3. `feat(ui): refresh Login, Signup, and Forgot Password pages with cohesive gradients and motion` — **(Neon + Low)**
  - [x] 4. `feat(ui): align Dashboard summary, vitals, and actions with final Phase 9 gradient/motion language` — **(Neon + Low)**
- **PR #14d** (`feat/pdf-card-and-readme`):
  - [x] 1. `feat(export): replace server pdfkit with JSON endpoint and 1-page client A4 Health Report print view` — **(Neon + Medium)**
  - [x] 2. `feat(export): replace Emergency Card with new client A4 printable card view (Warm Coral accents)` — **(Neon + Medium)** → *Open PR #14d, then New Chat*

### Phase 10 — `feat/fixes-validation-tests-pwa` → **PR #15**
- [x] 1a. `feat(validation): add server bounds, BD phone format, weekday/location enums, ObjectId params, and AI body schemas` — **(Neon + Medium)**
- [x] 1b. `feat(validation): add NumberInput and PhoneInput guards with shared limits` — **(Neon + Medium)**
- [x] 1c. `feat(validation): align client validators with server limits and show field-level API errors` — **(Neon + Medium)**
- [ ] 2. `fix(deploy): resolve Vercel production login and missing Demo personas on deployed environment` — **(Neon + Medium)**
- [ ] 3. `test(unit): add Vitest unit tests for scoring, BMI, Zod schemas, and AES-256-GCM encryption` — **(Hydrogen + Low)**
- [ ] 4. `test(integration): add Supertest auth, req.userId isolation, and demo read-only API tests in CI` — **(Neon + Medium)**
- [ ] 5. `test(e2e): add Playwright end-to-end tests for auth, core health flows, and A4 print exports` — **(Neon + Medium)**
- [ ] 6. `docs(readme): update README showcase with new screenshots, demo guide, and mark Phase 10 complete` — **(Hydrogen + Low)** → *Open PR #15, then New Chat*

### Phase 11 — `feat/ts-foundation` (~35 Core Contract Files, `allowJs: true`) → **PR #16**
- [ ] 1. `chore(ts): configure server/client tsconfig.json (allowJs, strict), tsx runner, and CI typecheck` — **(Neon + Low)**
- [ ] 2. `refactor(server): convert Zod validators to TypeScript with exported z.infer types` — **(Neon + Low)**
- [ ] 3. `refactor(server): convert middlewares and security/email utilities to TypeScript` — **(Neon + Low)**
- [ ] 4. `refactor(server): convert user, profile, medicine, doctor, and health Mongoose models to TypeScript` — **(Neon + Low)**
- [ ] 5. `refactor(server): convert AI, blood, lifestyle, prescription, report, and emergency models to TypeScript` — **(Neon + Low)**
- [ ] 6. `refactor(client): convert apiClient and shared API contract types to TypeScript` — **(Neon + Low)**
- [ ] 7. `docs(plan): mark Phase 11 complete for PR #16` — **(Hydrogen + Low)** → *Open PR #16, then New Chat*

### Phase 12 (Optional) — `feat/*` → **PR #17+**
- [ ] **PR #15a (Optional — Image-to-Form Fill)**: `feat(ai): add Gemini structured JSON auto-fill for Medicine and Health Log forms with user review` — **(Hydrogen + Medium)**
- [ ] **PR #15b (Optional — TanStack Query)**: `refactor(client): adopt TanStack Query per feature hook` — **(Hydrogen + Low)**
- [ ] **PR #15c (Optional — Full 257-File TypeScript Migration)**: `refactor(ts): migrate remaining server services/controllers and client JSX slices to TypeScript` — **(Neon + Low)** *(batch ~8 files per commit)*
- [ ] **PR #15d (Optional — Full Bangla UI `i18n`)**: `feat(i18n): extract client strings with react-i18next (en/bn)` — **(Hydrogen + Low)** *(batch by page)*
- [ ] **PR #15e (Optional — PWA)**: `feat(pwa): configure vite-plugin-pwa with installable manifest and NetworkOnly rule for /api/*` — **(Neon + Low)**

---

## 2. Release Tagging & GitHub Releases Schedule

Keep **1–2 active branches** (`main` + 1 active phase branch) and cut annotated semantic version tags on `main` after each milestone merges:

| Tag | Milestone | Status |
| :--- | :--- | :--- |
| `v0.5.0` | Phase 5 — Server Security, SSRF Fix & Full Zod Validation (PR #7) | Tagged (`072d6d0`) |
| `v0.6.0` | Phase 6 — `httpOnly` Cookie Auth, AES-256-GCM Encryption & `apiClient` (PR #8) | Tagged (`d2b75a3`) |
| `v0.7.0` | Phase 7 — Bundle Lazy-Loading, Image Compression, AI Bangla Toggle & Analytics (PR #12) | Tagged (`634530c`) |
| `v0.8.0` | Phase 8 — Resend/Brevo Email, OTP Reset, Google Login & Demo/Guest Modes (PR #13) | Tagged (`fd74e9c`) |
| `v0.9.0` | Phase 9 Complete — Full UI/UX, Dark Mode, Motion, Mobile Nav & PDF Redesign (after PR #14d merges) | Planned |
| `v0.10.0` | Phase 10 Complete — Validation & Vitest + Supertest CI Suite | Planned |
| `v1.0.0` | Phase 11 Complete — Incremental TypeScript Foundation (Production v1.0) | Planned |

---

## 3. Skills, Plugin, Subagents & GitHub CI Integration

- **Skills (`.agents/skills/`)**: Loaded on demand—`medisync-vertical-slice` (Phases 5–12), `medisync-security` (Phases 5, 6, 8), `medisync-testing` (Phase 10 + every commit), `medisync-code-review` & `medisync-pr-checklist` (pre-PR), `medisync-doc-sync` (doc commits).
- **Subagents (`.agents/agents/`)**: Run in isolated contexts—invoke `medisync-tester` after commits, and `medisync-security-auditor` + `medisync-reviewer` before opening each PR.
- **GitHub CI (`.github/workflows/ci.yml`)**: Runs `lint` + `build` + `node --check` on PRs to `main` (adds `npm test` in Phase 10 and `tsc --noEmit` in Phase 11).

---

## 4. Quick New-Chat Rule

Start **1 New Chat per Phase PR** (and per slice in Phase 9/12). Starter prompt for any new chat:
> *"Read `AGENTS.md`, `plan.md`, and `docs/WORKFLOW_AND_COMMIT_PLAN.md`, then execute the next unchecked commit in the active phase."*
