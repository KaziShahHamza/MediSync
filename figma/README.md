# Figma Design Assets

This folder holds local design references for updating MediSync's UI without hitting Figma MCP rate limits.

## Folder Layout

- `figma/pages/` — Export **1x PNG** screenshots of full page frames from Figma (e.g., `dashboard.png`, `medicines.png`).
- `figma/assets/` — Export **.svg** files for icons, logos, and small illustrations only.
- `figma/tokens.json` *(optional)* — Exported color, typography, or spacing tokens if the theme in `client/src/styles/core/variables.css` changes.

## Workflow

1. **Figma → Code**: Save the updated page as a 1x PNG in `figma/pages/<page>.png` (and any new icons in `figma/assets/`), then ask the agent to update that page.
2. **Code → Figma**: Run `cd client && npm run dev` and use the Figma capture extension (e.g., `html.to.design`) on `localhost` to pull the updated page back into editable Figma layers.
