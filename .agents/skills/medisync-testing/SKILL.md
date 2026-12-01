---
name: medisync-testing
description: Verification and testing workflow for MediSync covering ESLint, Vite production build, Node syntax checks, and targeted logic/API checks.
---

# MediSync Testing & Verification

Run these deterministic checks after every code change:

1. **Client lint** (must pass with 0 errors and 0 warnings):
   ```bash
   cd client && npm run lint
   ```
2. **Client production build**:
   ```bash
   cd client && npm run build
   ```
3. **Server syntax check**:
   ```bash
   find server -name "*.js" -not -path "*/node_modules/*" -print0 | xargs -0 -n1 node --check
   ```
4. **Targeted logic checks** (when touching scoring, health calculations, or Zod validators):
   - Test `server/utils/lifestyleScoring.js` and `server/utils/healthCalculations.js` with representative edge-case inputs via `node -e`.
   - Verify Zod schemas in `server/validators/` reject invalid payloads and accept valid ones.
