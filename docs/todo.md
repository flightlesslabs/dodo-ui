# TODO / Tasks

Status legend: `[ ]` todo, `[~]` in progress, `[x]` done, `[?]` blocked/needs decision

## Now (next session)

- [x] Scaffold monorepo + `packages/dodo-ui` skeleton (Vite + Svelte + `@sveltejs/package`, Storybook svelte-vite, Vitest, svelte-check, ESLint, Prettier, TS config).
- [x] Add Changesets setup (`.changeset/` config) and workspace scripts.
- [x] Create base folder structure (`components/`, `styles/`, `utils/`, `types/`, `stores/`, `config/`, `index.ts`).
- [x] Define token foundation (`styles/layers.scss`, `tokens.scss`, initial semantic tokens, dark mode via `data-theme`).
- [x] Implement `cn` utility (`src/lib/utils/cn/`) + export.
- [x] Implement `DodoProvider` (context + global store + theme/density/iconRoles scaffold).
- [x] Implement `Icon` (name/role/children, role map, provider integration).
- [x] Close foundation gaps before Button: provider `iconRoles` merge + token escape hatch, icon uses provider role map, density semantic token overrides, confirm store API shape.
- [x] Bundle local icon data for built-in role icons (offline/no runtime fetch) while keeping `@iconify/svelte` for public `name=...` (Phosphor roles bundled; add more as needed).
- [x] Implement `Button` (Bits UI base, full visual props, tokens, stories/tests). *(keep Button clean; no built-in toggle state)*
- [x] Implement `Link` (anchor-first component; Bits UI Button base, renders anchor when `href` present / button when action-only; link styling with color options + underline `none|hover|always`).
- [x] Implement `DodoPreview` (public themed preview frame for Storybook/docs/side-by-side examples).
- [x] Add AI/agent docs baseline (`AGENTS.md`, component manifest, llms, Storybook intro/AI pages, generate-ai-docs script).
- [x] Storybook docs quality pass: full prop docs + meaningful examples for every public component (`DodoProvider`, `Icon`, `Button`, `Link`, `DodoPreview`).
- [ ] Implement `Toggle` (generic boolean state component; snippet-only; `off/on` snippets; `pressed` bindable + `defaultPressed` + `onPressedChange`).
- [x] Fix/confirm BOM-free source files (UTF-8 BOM found in multiple files; removed in this session) and keep formatting/tooling clean.

## Decisions still open (small)

- [x] DodoProvider token override prop shape: `tokens` record (`--dodo-ui-*`) + `style`/`class` passthrough (implemented).
- [x] DodoProvider full-proof core: explicit `global` prop, nearest-scope inheritance, global-only store/root sync, uncontrolled global uses `dodoTheme` as mode source, context `isGlobal` + `setTheme`, `onResolvedThemeChange`.
- [~] Portal/overlay strategy: global provider can apply theme/density to `document.documentElement` (`applyThemeToRoot`, default true for global). Overlay components should still set portal-root theme from store/context (confirm when building Modal/Toast).
- [x] `overrides` API (v1): `colors` (role scales, Radix-like 12-step, light/dark or single) + `radius` + `font` + raw `tokens` escape hatch; mapped to CSS vars (`createDodoOverrideTokens`).
- [ ] Exact token naming/taxonomy and Radix scale mapping (spacing scale locked; color/semantic naming still open).
- [x] Global store action shape kept small/explicit; `setResolvedTheme` retained as root-provider sync action.

## Backlog

- [ ] `IconButton` component.
- [ ] More core components after token system stabilizes.
- [ ] Storybook docs polish + GitHub Pages deploy workflow (`/dodo-ui/` base path).
- [ ] Future packages in monorepo (e.g. data grid).
- [ ] Publish pipeline / npm release flow with Changesets.
- [ ] Migration notes from v1 (optional).
- [ ] (Parked research) Decide on elevation/shadow interaction tokens (`docs/research/haptics-and-elevation.md`).
- [x] (Parked/locked) Haptics/sound feedback API decisions locked for later: provider-only (global + nested local scope, nearest wins), no Button prop in v1, no store/event bus; context for policy + utility for side effect + component triggers on interaction; default off (`docs/research/haptics-and-elevation.md`).
