# MediSync Stabilization, Cleanup & Design Plan

This document tracks the agreed multi-phase plan for stabilizing, cleaning up, documenting, and refreshing **MediSync**. Any new chat or contributor can pick up from the next incomplete phase.

## Agreed Decisions & Constraints

- **No TypeScript or Next.js migration**: Keep the current React 19 + Vite + Express 5 + Mongoose 9 JavaScript codebase to avoid unnecessary token cost and churn.
- **Git workflow**: Never commit directly to `main`. Work on short-lived branches off `main`, open a PR to `main`, and delete the branch after merge (max 1–3 active branches at any time).
- **Comment standard**: Follow [AGENTS.md](AGENTS.md) (`// <filepath>` on line 1, 2–3 line `//` file summary, `//` for all JS/JSX comments, and section comments above key blocks).
- **Minimal fixes before refactors**: Fix broken builds, lint errors, and confirmed bugs first; log larger architectural refactors separately and tackle them one pattern at a time.
- **Design updates last**: Figma-driven UI updates happen in the final phase after code, docs, and CI are clean.
- **File length limit**: Keep files under **350 lines**; split larger modules when creating or substantially refactoring them.

---

## Phases

### Phase 0 — Git Hygiene & Initial Scaffolding (Current Branch: `docs/initial-plan-and-guides`)
- [x] Create `docs/initial-plan-and-guides` off `main` without touching `main`.
- [x] Create [AGENTS.md](AGENTS.md), [README.md](README.md), [plan.md](plan.md), and `figma/` structure.
- [ ] Audit the 12+ existing stale local/remote branches (`dev`, `feature`, `feature_2`–`feature_7`, `featuer_3`, `main-2`, `new_branch`, `production`, `redesign`) to confirm no unmerged work is lost, then delete merged/stale branches.
- [ ] PR `docs/initial-plan-and-guides` into `main` and delete the branch.

### Phase 1 — Read-Only Baseline & Issue Audit
- [ ] Run `cd client && npm run lint` and `cd client && npm run build` to capture all current errors.
- [ ] Run `node --check` across `server/` JS files and verify imports.
- [ ] Audit each feature slice (`auth`, `profile`, `health`, `medicines`, `doctors`, `prescriptions`, `reports`, `lifestyle`, `blood`, `dashboard`, `ai`, `export`) for:
  - Broken imports or runtime crashes
  - Missing `req.userId` ownership checks or body validation
  - Frontend/backend API contract mismatches
  - Deferred architectural refactors (logged separately, not mixed into Phase 2)

### Phase 2 — Minimal Bug, Lint & Build Fixes (`fix/baseline-and-lint` → PR → delete)
- [ ] Fix any client build errors.
- [ ] Fix all ESLint errors (React 19 hook/component rules, unused bindings, Fast Refresh context exports).
- [ ] Fix confirmed backend/frontend bugs and ownership/validation gaps.
- [ ] Re-verify with `npm run lint`, `npm run build`, and `node --check`.

### Phase 3 — Dead & Duplicate Code Cleanup (`chore/cleanup-dead-code` → PR → delete)
- [ ] Verify zero live imports, then delete:
  - `client/src/pages/z.test-pages/`
  - `client/src/components/z.test-components/`
  - `client/src/data/z.test-data/`
  - `server/routes/test-pages/blood.routes copy.js`
  - Unused duplicate `findDonors` implementations in `server/services/blood/` (establish a single owner).
- [ ] Re-verify lint, build, and server syntax checks.

### Phase 4 — Docs Sync, CI & Workspace Customizations (`docs/ci-and-agents-setup` → PR → delete)
- [ ] Update `.docs/*.md` (`ARCHITECTURE.md`, `CODEBASE_MAP.md`, `DATA_API_REFERENCE.md`, `DEVELOPMENT_GUIDE.md`, `PROJECT_CONTEXT.md`) to match the real codebase (including `server/controllers/`, `blood`, `aiChat*`, `EmergencyAlert`, profile photo routes, and current file paths).
- [ ] Remove or archive `.docs_2/` once all audit items are resolved.
- [ ] Add `.github/workflows/ci.yml` to run `client` lint + build and `server` syntax checks on PRs to `main`.
- [ ] Create a committed workspace plugin/customization set (skills & subagents for vertical-slice edits, testing, PR checklist, code review, security review, doc-sync, and PR workflow).

### Phase 5 — Design Refresh & Future Improvements (Feature PRs)
- [ ] **Figma → Code**: Place 1x PNG page frames in `figma/pages/` and SVG icons/assets in `figma/assets/`, then update pages one by one.
- [ ] **Code → Figma**: Capture live updated pages via Figma browser extension (`html.to.design`) for editable Figma layers.
- [ ] **Optional future tech upgrades** (one PR per improvement, only when needed):
  - Unified `apiClient` + TanStack Query (replace repeated raw `fetch()` + `localStorage` token reads)
  - Zod request/form validation
  - Unified PDF generation (`@react-pdf/renderer` or Playwright HTML-to-PDF instead of both `pdfkit` and `html2canvas`+`jspdf`)
  - `httpOnly` cookie auth + `/api/auth/me` session validation
  - Lightweight Vitest + Supertest suite for `lifestyleScoring`, `healthCalculations`, and auth/ownership routes
