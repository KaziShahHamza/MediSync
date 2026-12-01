# MediSync Development Guide

## 1. Core Conventions

- **Vertical-slice inspection**: Before editing any feature, inspect `server/routes/` → `server/controllers/` → `server/services/` → `server/models/` → `client/src/context/` or `hooks/` → `client/src/pages/` & `components/`.
- **Contract alignment**: Keep route paths, Zod schemas (`server/validators/`), Mongoose models, and client fetch consumers synchronized.
- **File size limit**: Keep source and doc files under **350 lines**. Split larger modules into focused helpers, hooks, services, or components.
- **Comments**: In JS/JSX files, use `//` only (line 1 relative path, blank line, 2–3 line summary, and concise section comments). Do not use `/* ... */` block comments in JS/JSX.

## 2. Backend Guidelines

- Protect all user-owned routes with `server/middlewares/auth.js` and scope every query by `user: req.userId`.
- Add or update Zod schemas in `server/validators/` and wire `validate()` (`server/middlewares/validate.js`) on new or updated endpoints.
- Keep route files thin: route → middleware → controller → service → model.
- Preserve `server/utils/healthCalculations.js` and `server/utils/lifestyleScoring.js` behavior unless explicitly asked to change domain rules.

## 3. Frontend Guidelines

- Extend existing contexts (`client/src/context/`) and feature hooks (`client/src/hooks/`) rather than creating parallel data layers.
- Follow React 19 + ESLint rules (`client/eslint.config.js`): avoid calling `setState` synchronously inside `useEffect` (prefer render-time state sync or derived state) and keep `exhaustive-deps` clean.
- Use Tailwind CSS v4 utilities alongside the shared design tokens and classes in `client/src/styles/`.

## 4. Verification Checklist

Before committing or opening a PR:

1. `cd client && npm run lint` (0 errors, 0 warnings)
2. `cd client && npm run build`
3. `find server -name "*.js" -not -path "*/node_modules/*" -print0 | xargs -0 -n1 node --check`
4. Verify no modified source file exceeds 350 lines and `main` was not committed to directly.
