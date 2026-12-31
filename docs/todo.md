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

## Locked plan: Input / TextField system (token gaps first)

> Locked direction (do this; don’t bikeshed during implementation unless a real blocker appears).

- [ ] **Architecture (locked)**
  - [ ] Build a **2-layer system**: `InputFrame` (public primitive) + `Input` (public default) / `Textarea` (public).
  - [ ] `InputFrame` is the reusable visual shell for textbox-like controls (input, textarea, search, password, number/date/combo-style controls later).
  - [ ] `Input`/`Textarea` handle native control semantics/bindings/attrs/refs; common cases should be one-liner.
  - [ ] Keep inline `prefix` / `suffix` snippets (consistent with Button/Link). No attached InputGroup/addon system yet (later).
- [ ] **Behavior/structure (locked)**
  - [ ] Frame owns visual chrome: border/bg/radius/height/focus/invalid/disabled/readOnly states.
  - [ ] Inner control is naked: no outline/border/background; fills available space (`flex:1; min-width:0`).
  - [ ] Default focus behavior uses `:focus-within` on frame (no mandatory manual focus wiring). Optional forced `focused` prop allowed.
  - [ ] Clicking frame padding/non-interactive affix area focuses inner control; do **not** steal clicks from interactive affix children (buttons/links/inputs).
  - [ ] Use flex layout + gap/padding tokens (no negative-margin affix hacks like v1).
  - [ ] Do not couple frame styles to a hardcoded child class (no `.InputBox` pattern). Style via frame contract (`input, textarea, [data-dodo-field-control]` / data attrs).
  - [ ] Textarea/multiline support: frame supports top-aligned affixes and min-height behavior.
- [ ] **Token gaps to close before component code (locked prerequisite)**
  - [x] Add/lock field semantic tokens (light + dark): `--dodo-ui-field-bg`, `--dodo-ui-field-bg-hover`, `--dodo-ui-field-bg-disabled`, `--dodo-ui-field-bg-readonly`, `--dodo-ui-field-border`, `--dodo-ui-field-border-hover`, `--dodo-ui-field-border-focus`, `--dodo-ui-field-border-invalid`, `--dodo-ui-field-text`, `--dodo-ui-field-placeholder`, `--dodo-ui-field-affix`, `--dodo-ui-field-label`, `--dodo-ui-field-message`, `--dodo-ui-field-message-error`.
  - [ ] Define focus+invalid rule and map to tokens (reuse `--dodo-ui-focus-ring-*`; decide invalid+focused border/ring behavior).
  - [ ] Decide initial `InputFrame`/`Input` variants (minimal set, e.g. `outline`/`surface`/`soft`) and map to existing palette/semantic tokens.
  - [x] Confirm control height/padding/gap/radius/density tokens work for text inputs; add field-specific tokens only where Button/control tokens don't fit. (Existing `--dodo-ui-control-*` tokens cover sizing; added missing `space-3-5`/`space-7` primitives used by comfortable density.)
  - [x] Define disabled/readOnly visual distinction (readonly should not look identical to disabled unless explicitly decided). (Readonly uses dedicated `--dodo-ui-field-bg-readonly`; disabled uses `--dodo-ui-field-bg-disabled` + disabled opacity/cursor at component layer.)
  - [x] Confirm affix/icon sizing + spacing uses existing tokens (no ad-hoc px values). (Use existing control gap/padding + icon size tokens.)
- [ ] **Implementation stages (locked sequence)**
  - [ ] **Stage F0 — Token/design prep:** add field tokens to `_colors.scss`/`_primitives.scss` (and docs/tokens notes as needed); verify dark+density.
  - [ ] **Stage F1 — `InputFrame` primitive:** types (`types.ts`), component, SCSS, data-state attrs, prefix/suffix, multiline, click-to-focus behavior, tests for focus/disabled/invalid class logic where practical.
  - [ ] **Stage F2 — `Input`:** wraps native input in `InputFrame`; bindable `value`/`ref`; passthrough native attrs; size/variant/radius/invalid/disabled/prefix/suffix; Storybook stories (default, prefix/suffix, search, password toggle, invalid, disabled, readonly, sizes, density, dark).
  - [ ] **Stage F3 — `Textarea`:** wraps native textarea in `InputFrame` (multiline); rows/resize handling; stories + parity with Input states.
  - [ ] **Stage F4 — Docs/AI sync:** update `docs/ai/component-manifest.json`, regenerate/check llms (`pnpm gen:ai-docs`, `pnpm gen:ai-docs:check`), export from `index.ts`, add changeset(s).
  - [ ] **Stage F5 — Follow-ups (after frame is proven):** `Field`/`Label`/`FormMessage` wiring, `SearchField` convenience (if needed), password/clear patterns as examples, then Select/Combobox can reuse frame.
- [ ] **Definition of done (per component)**
  - [ ] No Bits UI type leakage; public types in `types.ts` when 3+ or union-prop modes; exported from `index.ts`.
  - [ ] Token-driven (`--dodo-ui-*`), dark + density aware, native attrs passthrough to real control.
  - [ ] Storybook stories: description, controls/args, meaningful examples, copyable code matching render, dark example.
  - [ ] Manifest + llms updated and checked; tests/svelte-check clean as applicable; changeset added.
## Backlog

- [ ] `IconButton` component.
- [ ] More core components after token system stabilizes.
- [ ] Storybook docs polish + GitHub Pages deploy workflow (`/dodo-ui/` base path).
- [ ] Future packages in monorepo (e.g. data grid).
- [ ] Publish pipeline / npm release flow with Changesets.
- [ ] Migration notes from v1 (optional).
- [ ] (Parked research) Decide on elevation/shadow interaction tokens (`docs/research/haptics-and-elevation.md`).
- [x] (Parked/locked) Haptics/sound feedback API decisions locked for later: provider-only (global + nested local scope, nearest wins), no Button prop in v1, no store/event bus; context for policy + utility for side effect + component triggers on interaction; default off (`docs/research/haptics-and-elevation.md`).
