# AGENTS.md

Instructions for AI coding agents working in the **MediSync** repository.

## 1. Project Overview

MediSync is a personal health dashboard built as a **React 19 + Vite + Tailwind CSS v4** frontend (`client/`) and an **Express 5 + Mongoose 9 + MongoDB** backend (`server/`). Both packages use ES Modules (`"type": "module"`).

- **Stack policy**: Keep Vite + Express (do **not** migrate to Next.js). TypeScript is adopted **incrementally** (`allowJs: true`) starting in Phase 11—do not mass-convert untouched JS/JSX files outside the active task.
- Read [plan.md](plan.md) for the active multi-phase roadmap and current priorities.

## 2. Core Invariants (Never Break These)

- **User ownership**: Every user-owned MongoDB record (`Profile`, `Medicine`, `HealthLog`, `Doctor`, `Prescription`, `Report`, `LifestyleAssessment`, `AIReport`, `AIChat`, `AIChatData`, `EmergencyAlert`) must be scoped by `user: req.userId` on the server. Never trust client-supplied user IDs.
- **Auth contract**: `server/middlewares/auth.js` verifies `Authorization: Bearer <token>` (JWT payload `{ id: user._id }`) and sets `req.userId`.
- **Contract alignment**: When changing any API route, Mongoose model, or response shape, inspect and update the matching route, controller/service, model, and client context/hook/page together.
- **No silent logic changes**: Do not alter health calculations (`server/utils/healthCalculations.js`) or lifestyle scoring (`server/utils/lifestyleScoring.js`) without explicit verification.
- **File length limit**: Keep source files under **350 lines**. When creating or substantially refactoring a file that grows past 350 lines, split it into focused helpers, hooks, services, or components.

## 3. Code & Comment Conventions

Every newly created or substantially updated JS/JSX/TS/TSX file **must** follow this exact header and comment format:

- Line 1: Relative file path using `//` (e.g., `// client/src/context/ChatbotContext.jsx`).
- Blank line, followed by 2–3 lines explaining the file's purpose using consecutive `//` lines.
- **All** comments in JS/JSX/TS/TSX files must use `//` (use consecutive `//` lines for multi-line comments—do not use `/* ... */` block comments).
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
- Always create a short-lived branch off `main` per phase (e.g., `fix/...`, `perf/...`, `test/...`, `feat/...`), make focused commits on that branch, open **one PR into `main` only when the full phase is complete**, and delete the branch after merge.
- Keep only **1–3 active branches** at any time.
- **Model-switch & New-Chat handoffs**: Follow the per-commit `(Model + Effort)` list in [docs/WORKFLOW_AND_COMMIT_PLAN.md](docs/WORKFLOW_AND_COMMIT_PLAN.md):
  1. **After every commit**: Pause and tell the user which `(Model + Effort)` is recommended for the next commit so they can switch models before continuing.
  2. **After opening every Phase PR**: Tell the user to merge the PR on GitHub and **start a New Chat** with the recommended `(Model + Effort)` for the next phase.

## 6. Verification Commands

Run these checks before considering any change complete:

- **Client lint**: `cd client && npm run lint`
- **Client build**: `cd client && npm run build`
- **Server syntax check**: `find server -name "*.js" -not -path "*/node_modules/*" -print0 | xargs -0 -n1 node --check`

## 7. Documentation & Design Pointers

- [README.md](README.md) — Human setup, env vars, and feature overview.
- [plan.md](plan.md) — Current refactoring, cleanup, CI, and design roadmap.
- `docs/` — Detailed architecture, codebase map, API reference, and dev guide.
- `figma/` — Design reference folder (`figma/pages/` for 1x PNGs, `figma/assets/` for SVG icons/illustrations). Design updates happen last.
