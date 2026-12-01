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

### Phase 7 — `perf/speed-bangla-ai-analytics` → **PR #9**
- [ ] 1. `perf(client): lazy-load route pages, PDF export libraries, chart chunks, and compress icon_3.png` — **(Hydrogen + Low)**
- [ ] 2. `perf(upload): add client Canvas image compression (1800px/1200px/512px) and unified uploadToCloudinary helper` — **(Hydrogen + Low)**
- [ ] 3. `feat(ai): add English/Bangla language toggle for dashboard summary, document OCR, and AI chat` — **(Hydrogen + Low)**
- [ ] 4. `feat(analytics): integrate Google Analytics 4 (SPA route tracking) plus Vercel Analytics and Speed Insights` — **(Neon + Low)**
- [ ] 5. `docs(plan): mark Phase 7 complete for PR #9` — **(Neon + Low)** → *Open PR #9, then New Chat*

### Phase 8 — `feat/auth-google-otp-demo` → **PR #10**
- [ ] 1. `feat(email): add Resend API + Brevo HTTPS fallback email service and migrate emergency alerts` — **(Hydrogen + Medium)**
- [ ] 2. `feat(auth): add authenticated password update and 6-digit SHA-256 email OTP password reset` — **(Hydrogen + Medium)**
- [ ] 3. `feat(auth): add Google Identity Services login on client and verifyIdToken endpoint on server` — **(Hydrogen + Medium)**
- [ ] 4. `feat(demo): seed 3-5 read-only demo personas, mutation-blocking middleware, and login quick-pick` — **(Hydrogen + Low)**
- [ ] 5. `feat(guest): add 2h writable guest sessions, node-cron expiry cleanup, and AI/upload quota guards` — **(Hydrogen + Medium)** *(escalate to Carbon + Medium only if debugging edge cases)*
- [ ] 6. `docs: update README.md with Resend/Brevo, Google/OTP, and demo docs and mark Phase 8 complete for PR #10` — **(Neon + Low)** → *Open PR #10, then New Chat*

### Phase 11 (UI-First After Phase 8) — `feat/ui-redesign-<slice>` (Dark Mode + Motion + PDF) → **PRs #11a–d**
*(Use 1 New Chat per slice PR; propose layout/PNG mockup with **Hydrogen + Medium**, then code JSX/CSS in 2-page short commits)*
- **PR #11a** (`feat/ui-foundation-and-home`):
  - [ ] 1. `feat(theme): add semantic Light/Dark CSS variables ([data-theme="dark"], Light default) and LazyMotion setup` — **(Hydrogen + Medium)**
  - [ ] 2. `feat(ui): redesign Navbar, Footer, and Home landing page for desktop/mobile + dark mode` — **(Hydrogen + Medium)**
  - [ ] 3. `feat(ui): redesign Login, Signup, and Forgot Password pages for desktop/mobile + dark mode` — **(Hydrogen + Low)**
- **PR #11b** (`feat/ui-dashboard-health-ai`):
  - [ ] 1. `feat(ui): redesign Dashboard and Health tracking charts for desktop/mobile + dark mode` — **(Hydrogen + Medium)**
  - [ ] 2. `feat(ui): redesign Lifestyle assessment and AI Assistant for desktop/mobile + dark mode` — **(Hydrogen + Medium)**
- **PR #11c** (`feat/ui-records-blood-settings`):
  - [ ] 1. `feat(ui): redesign Medicines and Doctors pages for desktop/mobile + dark mode` — **(Hydrogen + Medium)**
  - [ ] 2. `feat(ui): redesign Prescriptions and Reports pages for desktop/mobile + dark mode` — **(Hydrogen + Low)**
  - [ ] 3. `feat(ui): redesign Blood donor/requests and Profile/Settings pages for desktop/mobile + dark mode` — **(Hydrogen + Medium)**
- **PR #11d** (`feat/pdf-card-and-readme`):
  - [ ] 1. `feat(export): redesign server pdfkit Health Report and client Emergency Card with NotoSansBengali` — **(Hydrogen + Medium)**
  - [ ] 2. `docs(readme): final showcase README with screenshots, demo accounts, and architecture summary` — **(Neon + Low)**

### Phase 9 (Post-UI Hardening) — `feat/pwa-and-test-suite` → **PR #12**
- [ ] 1. `feat(pwa): configure vite-plugin-pwa with installable manifest and NetworkOnly rule for /api/*` — **(Hydrogen + Low)**
- [ ] 2. `test(server): add Vitest unit tests for scoring, BMI, Zod schemas, and AES-256-GCM encryption` — **(Hydrogen + Low)**
- [ ] 3. `test(api): add Supertest auth, req.userId isolation, and demo read-only tests and wire into CI` — **(Hydrogen + Medium)**
- [ ] 4. `docs(plan): mark Phase 9 complete for PR #12` — **(Neon + Low)** → *Open PR #12, then New Chat*

### Phase 10 (Post-UI Type Safety) — `feat/ts-foundation` (~35 Core Contract Files, `allowJs: true`) → **PR #13**
- [ ] 1. `chore(ts): configure server/client tsconfig.json (allowJs, strict), tsx runner, and CI typecheck` — **(Hydrogen + Medium)**
- [ ] 2. `refactor(server): convert Zod validators to TypeScript with exported z.infer types` — **(Hydrogen + Low)**
- [ ] 3. `refactor(server): convert middlewares and security/email utilities to TypeScript` — **(Hydrogen + Low)**
- [ ] 4. `refactor(server): convert user, profile, medicine, doctor, and health Mongoose models to TypeScript` — **(Hydrogen + Low)**
- [ ] 5. `refactor(server): convert AI, blood, lifestyle, prescription, report, and emergency models to TypeScript` — **(Hydrogen + Low)**
- [ ] 6. `refactor(client): convert apiClient and shared API contract types to TypeScript` — **(Hydrogen + Low)**
- [ ] 7. `docs(plan): mark Phase 10 complete for PR #13` — **(Neon + Low)** → *Open PR #13, then New Chat*

### Phase 12 (Optional) — `feat/*` → **PR #14+**
- [ ] **PR #14a (Optional — Image-to-Form Fill)**: `feat(ai): add Gemini structured JSON auto-fill for Medicine and Health Log forms with user review` — **(Hydrogen + Medium)**
- [ ] **PR #14b (Optional — TanStack Query)**: `refactor(client): adopt TanStack Query per feature hook` — **(Hydrogen + Low)**
- [ ] **PR #14c (Optional — Full 257-File TypeScript Migration)**: `refactor(ts): migrate remaining server services/controllers and client JSX slices to TypeScript` — **(Hydrogen + Low)** *(batch ~8 files per commit)*
- [ ] **PR #14d (Optional — Full Bangla UI `i18n`)**: `feat(i18n): extract client strings with react-i18next (en/bn)` — **(Neon + Low)** *(batch by page)*

---

## 2. Skills, Plugin, Subagents & GitHub CI Integration

- **Skills (`.agents/skills/`)**: Loaded on demand—`medisync-vertical-slice` (Phases 5–12), `medisync-security` (Phases 5, 6, 8), `medisync-testing` (Phase 9 + every commit), `medisync-code-review` & `medisync-pr-checklist` (pre-PR), `medisync-doc-sync` (doc commits).
- **Subagents (`.agents/agents/`)**: Run in isolated contexts—invoke `medisync-tester` after commits, and `medisync-security-auditor` + `medisync-reviewer` before opening each PR.
- **GitHub CI (`.github/workflows/ci.yml`)**: Runs `lint` + `build` + `node --check` on PRs to `main` (adds `npm test` in Phase 9 and `tsc --noEmit` in Phase 10).

---

## 3. Quick New-Chat Rule

Start **1 New Chat per Phase PR** (and per slice in Phase 11/12). Starter prompt for any new chat:
> *"Read `AGENTS.md`, `plan.md`, and `docs/WORKFLOW_AND_COMMIT_PLAN.md`, then execute the next unchecked commit in the active phase."*
