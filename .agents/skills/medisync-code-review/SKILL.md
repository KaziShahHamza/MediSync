---
name: medisync-code-review
description: Code review checklist for MediSync covering React 19 hook rules, API contract alignment, duplication, 350-line limits, and comment conventions.
---

# MediSync Code Review

Inspect `git diff main...HEAD` against these criteria:

1. **Contract alignment**: Route paths, `server/validators/*.schema.js`, Mongoose models, and client `fetch()` callers match in field names, enums, and response shapes.
2. **React 19 / ESLint cleanliness**:
   - No synchronous `setState` inside `useEffect` (prefer render-time sync or derived state).
   - No component declarations inside render functions.
   - Clean `exhaustive-deps` and no unused bindings.
3. **Modularity & size**: No new or refactored source file exceeds 350 lines; no duplicated business logic across services or components.
4. **Conventions**: `// <relative-path>` header + 2–3 line summary + `//` section comments on new/updated JS/JSX files.
