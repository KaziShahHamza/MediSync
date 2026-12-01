# MediSync Execution Playbook: Commits, PRs, Agents, CI & Model Guide

Companion execution guide to [plan.md](../plan.md). Defines the planned commits and PRs per phase, how `.agents/` customizations and GitHub Actions CI operate, when to start new chats, and which model/effort tier (`Neon`, `Hydrogen`, `Carbon`) to select.

---

## 1. Commit-by-Commit & PR Plan (Phases 5 – 12)

Rule: **Multiple small, focused commits per branch → 1 PR into `main` only when the full phase passes all checks.**

### Phase 5 — `fix/server-security-and-zod` → **PR #7**
1. `docs: update plan.md, AGENTS.md, and workflow commit guide` *(done)*
2. `fix(security): restrict medical document image fetches to HTTPS Cloudinary with timeout and size limits`
3. `feat(security): add helmet, strict CORS, body size limit, NoSQL key sanitization, and auth/AI rate limits`
4. `feat(validation): add Zod schemas and form validation for health, doctor, prescription, report, and lifestyle`
5. `docs(plan): mark Phase 5 complete and log commits for PR #7`

### Phase 6 — `feat/cookie-auth-and-encryption` → **PR #8**
1. `feat(auth): add 7d JWT expiry, httpOnly cookie issuance, /api/auth/me, and /api/auth/logout`
2. `feat(client): add Vercel /api rewrite, Vite dev proxy, and unified apiClient replacing raw fetch calls`
3. `feat(security): add backwards-compatible AES-256-GCM encryption for private medical text fields`
4. `docs: sync auth/encryption docs and mark Phase 6 complete for PR #8`

### Phase 7 — `perf/speed-bangla-ai-analytics` → **PR #9**
1. `perf(client): lazy-load route pages, PDF export libraries, chart chunks, and compress icon_3.png`
2. `feat(ai): add English/Bangla language toggle for dashboard summary, document OCR, and AI chat`
3. `feat(analytics): integrate Vercel Analytics, Speed Insights, and optional GA4 referrer tracking`
4. `docs(plan): mark Phase 7 complete for PR #9`

### Phase 8 — `feat/auth-google-otp-demo` → **PR #10**
1. `feat(auth): add authenticated password update and 6-digit SHA-256 email OTP password reset`
2. `feat(auth): add Google Identity Services login on client and verifyIdToken endpoint on server`
3. `feat(demo): add 3-5 read-only demo personas, 2h writable guest sessions, cron cleanup, and quota guards`
4. `docs: update README.md and mark Phase 8 complete for PR #10`

### Phase 9 — `feat/pwa-and-test-suite` → **PR #11**
1. `feat(pwa): configure vite-plugin-pwa with installable manifest and NetworkOnly rule for /api/*`
2. `test(server): add Vitest unit tests for scoring, BMI, Zod schemas, and AES-256-GCM encryption`
3. `test(api): add Supertest auth, req.userId isolation, and demo read-only tests and wire into CI`
4. `docs(plan): mark Phase 9 complete for PR #11`

### Phase 10 — `feat/ts-foundation` → **PR #12**
1. `chore(ts): configure server and client tsconfig.json (allowJs, strict) and add typecheck to CI`
2. `refactor(server): convert Zod validators, middlewares, and Mongoose models to TypeScript`
3. `refactor(client): convert apiClient and shared contract types to TypeScript`
4. `docs(plan): mark Phase 10 complete for PR #12`

### Phase 11 — `feat/ui-redesign-<slice>` & `feat/pdf-card-redesign` → **PRs #13a–d**
- Split into **3–4 slice PRs** so diffs stay under 350 lines/file and easy to review:
  - **PR #13a**: Design tokens, Navbar/Footer, Home, Login/Signup + `LazyMotion` setup
  - **PR #13b**: Dashboard, Health, Lifestyle, Assistant desktop/mobile UI + motion
  - **PR #13c**: Medicines, Doctors, Prescriptions, Reports, Blood, Profile/Settings UI
  - **PR #13d**: Server `pdfkit` Health Report + client Emergency Card redesign + final `README.md` showcase

### Phase 12 (Optional) — `feat/tanstack-query` / `feat/bangla-i18n` → **PR #14+**
- Separate optional PRs per feature hook (`TanStack Query`) or page batch (`react-i18next` Bangla UI).

---

## 2. How Skills, Plugin, Subagents & GitHub Workflows Work Together

### Workspace Plugin & Skills (`.agents/plugins/medisync/` & `.agents/skills/`)
Skills load **on demand** (progressive disclosure—zero token cost until needed):
- `medisync-vertical-slice`: Activated during Phases 5–12 whenever routes, validators, models, or hooks are edited.
- `medisync-security`: Activated during Phases 5, 6, and 8 (SSRF, cookies, AES-256-GCM, OAuth, Demo/Guest guards).
- `medisync-testing`: Activated after every commit and when expanding Vitest/Supertest in Phase 9.
- `medisync-code-review` & `medisync-pr-checklist`: Activated right before opening each Phase PR.
- `medisync-doc-sync`: Activated when updating `docs/*.md`, `README.md`, and `plan.md` at the end of a phase.

### Subagents (`.agents/agents/`)
Run in **isolated context windows** so noisy logs and full-diff reviews don't bloat your main chat:
- `medisync-tester`: Runs `npm run lint`, `npm run build`, `node --check`, `npm test`, and `npm run typecheck`.
- `medisync-security-auditor`: Audits `git diff main...HEAD` before opening PRs for Phases 5, 6, and 8.
- `medisync-reviewer`: Checks 350-line limits, `//` file headers, React 19 hook rules, and `plan.md` checkmarks before PR creation.

### GitHub Actions Workflow (`.github/workflows/ci.yml`)
Automatically gates every PR targeting `main`:
- **Today (Phases 5–8)**: Runs `client` `npm run lint` + `npm run build` and `server` `node --check`.
- **Phase 9 upgrade**: Adds `npm test` (Vitest + Supertest).
- **Phase 10 upgrade**: Adds `npm run typecheck` (`tsc --noEmit` on `client` and `server`).

---

## 3. Model & Effort Selection Guide (`Neon` · `Hydrogen` · `Carbon`)

| Model & Effort | Token / Quota Cost | Best Tasks in This Plan |
| :--- | :--- | :--- |
| **Neon** *(Low / Medium)* | **Lowest** | `README.md` / doc syncs, Git branch cleanup, small copy/CSS tweaks, and repetitive Phase 12 `i18n` string extraction batches. |
| **Hydrogen** *(Medium)* | **Low–Moderate (Best Daily Driver)** | Well-scoped implementation: **Phase 5** Zod schemas & form validation, **Phase 7** (`React.lazy`, AI Bangla prompt toggle, Analytics), **Phase 9** (PWA + unit tests), and **Phase 10/12** routine `.js → .ts` file conversions. |
| **Hydrogen** *(High)* | **Moderate** | Multi-file feature wiring like **Phase 8** Settings password update, OTP UI, and Demo persona seeding, or **Phase 11** implementing an already-approved PNG mockup into JSX/Tailwind. |
| **Carbon** *(Medium)* | **Med–High** | Cross-cutting architecture & security: **Phase 5** SSRF/CORS/NoSQL hardening, **Phase 6** (`httpOnly` cookies + Vercel proxy + `apiClient`), **Phase 8** Google OAuth + Guest quota/cron design, **Phase 10** initial `tsconfig` setup, and **Phase 11** designing PNG mockups & PDF layouts. |
| **Carbon** *(High)* | **Highest (Use Sparingly)** | Reserve **only** for `/grill-me` roadmap architecture, **Phase 6** `AES-256-GCM` encryption + auth edge-case review, or debugging tricky cross-origin cookie/OAuth bugs. |

---

## 4. When to Start a New Chat (Token Hygiene Rules)

Long chats resend the entire conversation history on every turn. Follow these rules to save 70–85% of tokens:

1. **Start 1 New Chat per Phase**: Begin Phase 5 in a **fresh chat** now that planning is done! Prompt template:
   > *"Read `AGENTS.md` and `plan.md` (and `docs/WORKFLOW_AND_COMMIT_PLAN.md`), then implement Phase 5 on branch `fix/server-security-and-zod`."*
2. **After every merged PR**: Close the chat, start a fresh chat for the next phase so old diffs and build logs are dropped.
3. **Split Phase 11 (UI Redesign) into 1 Chat per 2–3 Pages**: Images + CSS iterations grow context fast—do Navbar/Home/Auth in one chat, Dashboard/Health in the next, etc.
4. **Use `/compact` mid-phase** only if a single phase exceeds ~25 turns before its PR is ready.
