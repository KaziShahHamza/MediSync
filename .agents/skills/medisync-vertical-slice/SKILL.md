---
name: medisync-vertical-slice
description: Guide for implementing or updating any MediSync feature across Express routes, Zod validators, controllers, services, Mongoose models, and React contexts/hooks/pages.
---

# MediSync Vertical-Slice Workflow

1. **Trace before editing** (line-ranged reads only):
   - Backend: `server/routes/` → `server/validators/` → `server/controllers/` → `server/services/` → `server/models/`
   - Frontend: `client/src/context/` or `client/src/hooks/` → `client/src/pages/` & `client/src/components/`
2. **Preserve core invariants**:
   - Scope every user-owned MongoDB query by `user: req.userId`.
   - Keep `Authorization: Bearer <token>` and `{ id: user._id }` JWT contract intact.
   - Do not alter `server/utils/healthCalculations.js` or `server/utils/lifestyleScoring.js` without explicit verification.
3. **Follow file & comment standards**:
   - Line 1: `// <relative-file-path>`, blank line, 2–3 `//` lines explaining purpose.
   - Use `//` for all JS/JSX comments; keep every file under 350 lines.
4. **Verify**: Run `cd client && npm run lint`, `cd client && npm run build`, and server `node --check`.
