# AGENTS.md

Instructions for AI coding agents working in the **MediSync** repository.

## 1. Project Overview

MediSync is a personal health dashboard built as a **React 19 + Vite + Tailwind CSS v4** frontend (`client/`) and an **Express 5 + Mongoose 9 + MongoDB** backend (`server/`). Both packages use ES Modules (`"type": "module"`).

- **Do NOT convert to TypeScript or Next.js** unless explicitly requested in a future milestone; keep the existing JS/JSX + Vite + Express stack.
- Read [plan.md](plan.md) for the active multi-phase roadmap and current priorities.

## 2. Core Invariants (Never Break These)

- **User ownership**: Every user-owned MongoDB record (`Profile`, `Medicine`, `HealthLog`, `Doctor`, `Prescription`, `Report`, `LifestyleAssessment`, `AIReport`, `AIChat`, `AIChatData`, `EmergencyAlert`) must be scoped by `user: req.userId` on the server. Never trust client-supplied user IDs.
- **Auth contract**: `server/middlewares/auth.js` verifies `Authorization: Bearer <token>` (JWT payload `{ id: user._id }`) and sets `req.userId`.
- **Contract alignment**: When changing any API route, Mongoose model, or response shape, inspect and update the matching route, controller/service, model, and client context/hook/page together.
- **No silent logic changes**: Do not alter health calculations (`server/utils/healthCalculations.js`) or lifestyle scoring (`server/utils/lifestyleScoring.js`) without explicit verification.
- **File length limit**: Keep source files under **350 lines**. When creating or substantially refactoring a file that grows past 350 lines, split it into focused helpers, hooks, services, or components.

## 3. Code & Comment Conventions

Every newly created or substantially updated JS/JSX file **must** follow this exact header and comment format:

- Line 1: Relative file path using `//` (e.g., `// client/src/context/ChatbotContext.jsx`).
- Blank line, followed by 2–3 lines explaining the file's purpose using consecutive `//` lines.
- **All** comments in JS/JSX files must use `//` (use consecutive `//` lines for multi-line comments—do not use `/* ... */` block comments in JS/JSX).
- Place concise `//` comments above important sections, non-obvious logic, and invariants for both humans and LLMs.

Example:

```js
// client/src/context/ChatbotContext.jsx

// Manages AI assistant conversation state, quotas, and active chat state.
// Delegates asynchronous chat operations to the chatbot action hook.
// Keeps the existing useChatbot API unchanged for all consuming components.
```

## 4. Low-Token Exploration Order

Before editing any feature, trace only that vertical slice in order using targeted search + line-ranged reads:

1. `server/routes/` → `server/controllers/` → `server/services/` → `server/models/`
2. `client/src/context/` or `client/src/hooks/` → `client/src/pages/` & `client/src/components/`

## 5. Git & PR Workflow

- **`main` is protected / untouched**: Never commit directly to `main`.
- Always create a short-lived branch off `main` (e.g., `fix/...`, `chore/...`, `docs/...`, `feat/...`), open a PR into `main`, and delete the branch after merge.
- Keep only **1–3 active branches** at any time.

## 6. Verification Commands

Run these checks before considering any change complete:

- **Client lint**: `cd client && npm run lint`
- **Client build**: `cd client && npm run build`
- **Server syntax check**: `find server -name "*.js" -not -path "*/node_modules/*" -print0 | xargs -0 -n1 node --check`

## 7. Documentation & Design Pointers

- [README.md](README.md) — Human setup, env vars, and feature overview.
- [plan.md](plan.md) — Current refactoring, cleanup, CI, and design roadmap.
- `.docs/` — Detailed architecture, codebase map, API reference, and dev guide (note: verify against actual code until Phase 4 doc-sync completes).
- `figma/` — Design reference folder (`figma/pages/` for 1x PNGs, `figma/assets/` for SVG icons/illustrations). Design updates happen last.
