---
name: medisync-doc-sync
description: Keeps AGENTS.md, README.md, plan.md, and .docs/*.md synchronized with the actual MediSync codebase.
---

# MediSync Documentation Sync

Update documentation whenever routes, models, validators, providers, or stack dependencies change:

1. **Check truth against code**: Verify every mentioned file path, route prefix, model field, and script directly against `client/` and `server/`.
2. **Update the right files**:
   - `.docs/CODEBASE_MAP.md` — directory layout & vertical-slice table
   - `.docs/DATA_API_REFERENCE.md` — models, Zod validation, API endpoints
   - `.docs/ARCHITECTURE.md` — runtime layers & integrations
   - `.docs/PROJECT_CONTEXT.md` & `.docs/DEVELOPMENT_GUIDE.md` — features, invariants, conventions
   - `README.md` & `AGENTS.md` — setup, env vars, commands, and agent rules
3. **Keep docs concise**: Keep each `.md` file focused and under 350 lines.
