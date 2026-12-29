# AGENTS.md (Dodo UI v2)

This repo is the Dodo UI v2 workspace (`@flightlesslabs/dodo-ui`, Svelte 5).

## Read first

- `docs/README.md` — docs index
- `docs/decisions.md` — locked decisions (naming, tokens, styling, provider rules)
- `docs/todo.md` — current status / next tasks
- `docs/design-tokens.md` — token rules (spacing/radius/typography/shadows/motion/z-index/colors)
- `docs/components/*.md` — component specs

## Project rules

- Svelte 5 + TypeScript. No SvelteKit.
- Package name stays `@flightlesslabs/dodo-ui`.
- No Bits UI type leakage. Wrap Bits UI internally.
- Styling is SCSS in separate `.scss` files (no Svelte `<style>`). Use global class naming + `@layer`.
- Token-driven only: use `--dodo-ui-*` tokens (no ad-hoc spacing/colors/radius/motion).
- Dark mode via `data-theme="light"|"dark"` and DodoProvider/DodoPreview.
- Component folder pattern: `Component/Component.svelte`, `Component.scss`, `types.ts` (when non-trivial), tests, stories.
- Export public types from `src/lib/index.ts` via `./types.js` (single source of truth).

## Before coding

- Check `docs/decisions.md` and relevant component spec.
- Prefer existing tokens/utilities (`cn`, `DodoProvider`, `Icon`, `dodoTheme`).

## AI/docs sync

- When component API changes, update: ypes.ts, docs/components/*.md, docs/ai/component-manifest.json, then run pnpm gen:ai-docs (regenerates packages/dodo-ui/public/llms.txt). Also update Storybook AI/Reference page.

## Validation

Run in `dodo-ui-v2/`:

- `pnpm -r check`
- `pnpm -r lint`
- `pnpm -r test`
