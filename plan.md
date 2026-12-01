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

### Phase 0 — Git Hygiene & Initial Scaffolding
- [x] Create `docs/initial-plan-and-guides` off `main` without touching `main`.
- [x] Create [AGENTS.md](AGENTS.md), [README.md](README.md), [plan.md](plan.md), and `figma/` structure.
- [x] Audit the 12+ existing stale local/remote branches (`dev`, `feature`, `feature_2`–`feature_7`, `featuer_3`, `main-2`, `new_branch`, `production`, `redesign`) — pruned 12 stale local / 11 remote branches; kept `feature` for its unmerged Zod validation work.
- [x] PR `docs/initial-plan-and-guides` into `main` (PR #1) and delete the branch.

### Phase 1 — Read-Only Baseline & Issue Audit
- [x] Run `cd client && npm run lint` and `cd client && npm run build` to capture all current errors.
- [x] Run `node --check` across `server/` JS files and verify imports.
- [x] Audit route auth coverage, duplicate `findDonors`, `z.test-*` removal status, and 350-line file limits.

### Phase 2 — Minimal Bug, Lint & Build Fixes (`fix/baseline-and-lint` → PR → delete)
- [x] Confirm client production build passes (`npm run build`).
- [x] Fix all 23 ESLint errors and 2 warnings (`eslint.config.js` `argsIgnorePattern` + `react-refresh` context hooks, `ChatInput.jsx`, `ManagementTokenModal.jsx`, `useAssistant.js`, `AssessmentControls.jsx`, `useSubmitBloodRequest.js`, `useBloodRequests.js`, `useBloodSearch.js`).
- [x] Re-verify with `npm run lint` (0 errors, 0 warnings), `npm run build`, and `node --check`.

### Phase 3 — Dead & Duplicate Code Cleanup (`chore/cleanup-dead-code` → PR → delete)
- [x] Verify zero live imports, then delete unused duplicate `server/services/blood/bloodDonorService.js` (keeping `bloodRequestManagementService.js` as owner) and unreferenced `client/src/data/districtsData_2.js`. (`z.test-*` and `blood.routes copy.js` were already removed.)
- [x] Re-verify lint, build, and server syntax checks.

### Phase 3.5 — Review & Port Unmerged Validation (`feature` branch → PR → delete `feature`)
- [x] Diff `feature` against `main` (`server/validators/*.schema.js`, `server/middlewares/validate.js`, `client/src/utils/auth/authValidation.js`, `bloodRequestValidation.js`, etc.), merge cleanly, and verify lint/build/syntax.
- [x] PR `feat/merge-zod-validation` into `main` (PR #4) and delete `feature`.

### Phase 4 — Docs Sync, CI & Workspace Customizations (`docs/ci-and-agents-setup` → PR → delete)
- [x] Update `docs/*.md` (`ARCHITECTURE.md`, `CODEBASE_MAP.md`, `DATA_API_REFERENCE.md`, `DEVELOPMENT_GUIDE.md`, `PROJECT_CONTEXT.md`) and `README.md` to match the real codebase.
- [x] Remove `.docs_2/` now that all audit items are resolved.
- [x] Add `.github/workflows/ci.yml` to run `client` lint + build and `server` syntax checks on PRs to `main`.
- [x] Create committed workspace plugin, skills, and subagents in `.agents/` (vertical-slice, testing, PR checklist, code review, security, doc-sync).

### Phase 5 — Design Refresh & Future Improvements (Feature PRs)
- [ ] **Figma → Code**: Place 1x PNG page frames in `figma/pages/` and SVG icons/assets in `figma/assets/`, then update pages one by one.
- [ ] **Code → Figma**: Capture live updated pages via Figma browser extension (`html.to.design`) for editable Figma layers.
- [ ] **Optional future tech upgrades** (one PR per improvement, only when needed):
  - Unified `apiClient` + TanStack Query (replace repeated raw `fetch()` + `localStorage` token reads)
  - Zod request/form validation
  - Unified PDF generation (`@react-pdf/renderer` or Playwright HTML-to-PDF instead of both `pdfkit` and `html2canvas`+`jspdf`)
  - `httpOnly` cookie auth + `/api/auth/me` session validation
  - Lightweight Vitest + Supertest suite for `lifestyleScoring`, `healthCalculations`, and auth/ownership routes

---

## Commit & PR Log

| Phase | Branch | Key Commits | PR | Status |
| ----- | ------ | ----------- | -- | ------ |
| Phase 0 (Initial setup & branch cleanup) | `docs/initial-plan-and-guides` | `3b80e44`, `b03687a` | [#1](https://github.com/KaziShahHamza/MediSync/pull/1) | Merged |
| Phase 1–2 (Baseline audit & lint fixes) | `fix/baseline-and-lint` | `c801ec3` | [#2](https://github.com/KaziShahHamza/MediSync/pull/2) | Merged |
| Phase 3 (Dead code cleanup) | `chore/cleanup-dead-code` | `a1957b1` | [#3](https://github.com/KaziShahHamza/MediSync/pull/3) | Merged |
| Phase 3.5 (Port `feature` Zod validation) | `feat/merge-zod-validation` | `c0089c3` | [#4](https://github.com/KaziShahHamza/MediSync/pull/4) | Merged |
| Phase 4 (Docs, CI & customizations) | `docs/ci-and-agents-setup` | `bcb133d` | [#5](https://github.com/KaziShahHamza/MediSync/pull/5) | Merged |
| Phase 4.1 (SKILL frontmatter & `docs/` rename) | `fix/skill-frontmatter-and-docs-dir` | Fix YAML frontmatter & `.docs` → `docs` | Pending | Ready for PR |
| Phase 5 (Figma design & upgrades) | `feat/design-refresh` (per slice) | — | — | Pending |
