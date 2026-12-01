# MediSync Stabilization, Security, Speed & TypeScript Plan

This document tracks the agreed multi-phase plan for stabilizing, securing, optimizing, testing, and incrementally typing **MediSync**. Any new chat or contributor can pick up from the next incomplete phase.

## Agreed Decisions & Constraints

- **Stack & TypeScript**: Keep **React 19 + Vite + Express 5 + Mongoose 9** (no Next.js). Adopt **TypeScript incrementally** (`allowJs: true`) starting in Phase 9—converting Zod schemas, middlewares, models, and `apiClient` first, then feature slices gradually.
- **Production deployment**: Frontend on **Vercel**, Backend on **Render** (`512 MB` RAM—avoid Chromium/Playwright on server), DB on **MongoDB Atlas**, AI via **Gemini API**.
- **Git & PR workflow**: Never commit directly to `main`. Work on a short-lived branch per phase off `main`, make focused commits on that branch, open **one PR only upon completing the full phase** (never one PR per commit), and delete the branch after merge (max 1–3 active branches).
- **Comment & file-size standard**: Follow [AGENTS.md](AGENTS.md) (`// <filepath>` on line 1, 2–3 line `//` file summary, `//` for all JS/JSX/TS/TSX comments, section comments above key blocks, and **<350 lines** per file).
- **Design updates last**: Propose PNG mockups in `figma/pages/` for approval before editing UI code in Phase 10.

---

## Completed Phases (0 – 4.1)

### Phase 0 — Git Hygiene & Initial Scaffolding
- [x] Create `docs/initial-plan-and-guides` off `main` without touching `main`.
- [x] Create [AGENTS.md](AGENTS.md), [README.md](README.md), [plan.md](plan.md), and `figma/` structure.
- [x] Audit and prune 12 stale local / 11 remote branches; merge PR #1 and delete branch.

### Phase 1 — Read-Only Baseline & Issue Audit
- [x] Run `cd client && npm run lint`, `cd client && npm run build`, and `server/` `node --check`.
- [x] Audit route auth coverage, duplicate services, `z.test-*` removal status, and 350-line file limits.

### Phase 2 — Minimal Bug, Lint & Build Fixes (`fix/baseline-and-lint`)
- [x] Fix all 23 ESLint errors and 2 warnings across 9 client files; verify `lint`, `build`, and `node --check` (PR #2).

### Phase 3 — Dead & Duplicate Code Cleanup (`chore/cleanup-dead-code`)
- [x] Remove unreferenced `server/services/blood/bloodDonorService.js` and `client/src/data/districtsData_2.js` (PR #3).

### Phase 3.5 — Review & Port Unmerged Validation (`feat/merge-zod-validation`)
- [x] Merge Zod validators (`server/validators/*.schema.js`, `validate.js`) and client form validation from `feature`, verify checks, merge PR #4, and delete `feature`.

### Phase 4 & 4.1 — Docs Sync, CI & Workspace Customizations (`docs/ci-and-agents-setup`, `fix/skill-frontmatter-and-docs-dir`)
- [x] Sync `docs/*.md` and `README.md` with real codebase; remove `.docs_2/` (PR #5).
- [x] Add `.github/workflows/ci.yml` (`client` lint + build, `server` syntax check) and `.agents/` plugin, 6 skills, and 3 subagents (PR #5).
- [x] Quote `SKILL.md` YAML frontmatter and rename `.docs/` → `docs/` across repo (PR #6).

---

## Active & Upcoming Phases (5 – 10)

### Phase 5 — Server Security & Full Zod Coverage (`fix/server-security-and-zod` → PR on completion)
- [ ] **Close SSRF & DoS in `server/services/medicalDocumentAiService.js`**: Enforce HTTPS Cloudinary host whitelist (`res.cloudinary.com`), request timeout, and `maxContentLength` / `maxBodyLength` caps before `axios.get(imageUrl)`.
- [ ] **Express & HTTP hardening in `server/server.js`**:
  - Add `helmet` security headers and `app.set("trust proxy", 1)` for Render.
  - Lock `cors()` to explicit allowed origins (`CLIENT_URL` + localhost dev) with `credentials: true`.
  - Cap JSON payload size (`express.json({ limit: "100kb" })`) and sanitize MongoDB `$` / `.` operator injection payloads.
  - Add `express-rate-limit` on `/api/auth/login`, `/api/auth/signup`, and Gemini AI `/analyze` & `/summary/generate` endpoints.
- [ ] **Complete Zod validation** on remaining route modules: `health`, `doctor`, `prescription`, `report`, and `lifestyle`.
- [ ] Verify `lint`, `build`, `node --check`, update checkmarks, and open Phase 5 PR.

### Phase 6 — `httpOnly` Cookie Auth + Unified `apiClient` (`feat/cookie-auth-and-api-client` → PR on completion)
- [ ] Add JWT `expiresIn` (e.g. `7d`) in `server/services/authService.js`, issue `httpOnly; Secure; SameSite=Lax` cookies on login/signup, and add `GET /api/auth/me` + `POST /api/auth/logout`.
- [ ] Update `server/middlewares/auth.js` to verify the `httpOnly` cookie (with temporary Bearer fallback if needed).
- [ ] Add `client/vercel.json` (`/api/:path*` rewrite to Render backend) and Vite `server.proxy` so cookies stay first-party in Safari/Brave.
- [ ] Replace all 40 raw `fetch()` + `localStorage` token calls with `client/src/utils/apiClient.js` (`credentials: "include"` + auto-401 session clear).
- [ ] Verify checks, update `docs/DATA_API_REFERENCE.md` & `AGENTS.md` auth contract, and open Phase 6 PR.

### Phase 7 — Frontend Speed & Bundle Splitting (`perf/client-bundle-and-assets` → PR on completion)
- [ ] Convert route page imports in `client/src/App.jsx` to `React.lazy()` + `<Suspense>`.
- [ ] Dynamically `import()` `jspdf` + `html2canvas` on Emergency Card export and configure `manualChunks` for `chart.js` in `client/vite.config.js`.
- [ ] Compress `client/assets/icon_3.png` (`1.35 MB`).
- [ ] Verify build output chunk sizes, `lint`, and open Phase 7 PR.

### Phase 8 — Vitest + Supertest Safety Net (`test/critical-logic-and-auth` → PR on completion)
- [ ] Add Vitest unit tests for `server/utils/lifestyleScoring.js`, `server/utils/healthCalculations.js`, and `server/validators/`.
- [ ] Add Supertest route tests verifying `401` unauthenticated rejection and `req.userId` cross-user isolation.
- [ ] Add test step to `.github/workflows/ci.yml` and open Phase 8 PR.

### Phase 9 — Incremental TypeScript Foundation (`feat/ts-foundation` → PR on completion)
- [ ] Add `tsconfig.json` (`allowJs: true`, `strict: true`) and `typecheck` scripts (`tsc --noEmit`) to `server/`, `client/`, and `.github/workflows/ci.yml`.
- [ ] Convert core contracts first: `server/validators/*.ts` (with exported `z.infer` types), `server/middlewares/*.ts`, `server/models/*.ts`, and `client/src/utils/apiClient.ts`.
- [ ] Verify `typecheck`, `lint`, `build`, and tests, then open Phase 9 PR.

### Phase 10 — Deferred Polish (Separate Feature PRs)
- [ ] **Incremental TypeScript slices**: Convert remaining server services/controllers and client hooks/components slice-by-slice when touched.
- [ ] **TanStack Query**: Adopt `@tanstack/react-query` incrementally per feature hook on top of `apiClient`.
- [ ] **UI Design Refresh**: Propose PNG mockups in `figma/pages/` per page, get approval, then update React/Tailwind code.
- [ ] **PDF Unification (Optional)**: Keep lightweight server `pdfkit` + lazy-loaded client `jspdf` unless unified `@react-pdf/renderer` templates are desired later.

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
| Phase 5 (Server security & full Zod) | `fix/server-security-and-zod` | Roadmap update in `plan.md` (in progress) | — | In Progress |
| Phase 6 (`httpOnly` cookie auth + `apiClient`) | `feat/cookie-auth-and-api-client` | — | — | Pending |
| Phase 7 (Frontend speed & bundle splitting) | `perf/client-bundle-and-assets` | — | — | Pending |
| Phase 8 (Vitest + Supertest safety net) | `test/critical-logic-and-auth` | — | — | Pending |
| Phase 9 (Incremental TypeScript foundation) | `feat/ts-foundation` | — | — | Pending |
| Phase 10 (TS slices, TanStack Query, UI refresh) | `feat/*` (one PR per slice) | — | — | Pending |
