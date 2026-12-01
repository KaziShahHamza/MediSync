---
name: medisync-pr-checklist
description: Pre-PR checklist for MediSync ensuring branch hygiene, plan.md checkmarks, file-size limits, and passing CI gates before opening a PR into main.
---

# MediSync PR Checklist

Before pushing a branch and opening a PR into `main`:

1. **Branch hygiene**: Confirm you are on a short-lived branch off `main` (never commit directly to `main`; keep 1–3 active branches max).
2. **Verification gates**:
   - `cd client && npm run lint` passes (0 errors, 0 warnings).
   - `cd client && npm run build` passes.
   - `server/` `node --check` passes.
3. **File & comment rules**:
   - Modified/new JS/JSX files have `// <relative-path>` header + `//` comments only.
   - No modified source file exceeds 350 lines.
4. **Plan & PR**:
   - Check off completed items `[x]` in `plan.md` and update the **Commit & PR Log**.
   - Open **one PR per phase/feature** into `main` with a concise summary and verification results.
   - Remind the user to merge on GitHub and **open a New Chat** with the next phase's recommended `(Model + Effort)` from `docs/WORKFLOW_AND_COMMIT_PLAN.md`.
