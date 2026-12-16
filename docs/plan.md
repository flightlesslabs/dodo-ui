# Dodo UI v2 Plan

> Living plan. Update status here in the same PR/commit as the work.
> Last updated: 2026-12-14 (initial)

## Status legend

- `[ ]` todo
- `[~]` in progress
- `[x]` done
- `[!]` blocked / needs decision

## Milestone 0 — Foundation (multi-PC sync) 

Goal: anyone can clone this repo on any PC and know what to do.

- [x] Clone repo as `dodo-ui-v2` (reference `dodo-ui` folder kept separately).
- [x] Create working branch `feat/design-system-v2`.
- [x] Install Hashira skills into repo (`.agents/skills/hashira`, `.agents/skills/hashira-svelte-ui`).
- [x] Set Node version to 26 (`.nvmrc`).
- [x] Add `AGENTS.md` with project rules/constraints.
- [x] Add `docs/plan.md` and initial ADRs.
- [ ] Confirm package manager / install works on Node 26 (`pnpm install`, `pnpm build`).
- [ ] Decide final public name/scope for v2 package(s) (working name remains dodo-ui for now). See ADR 0001.
- [ ] Set up CI baseline (typecheck/build/lint/test) for the v2 branch.

## Milestone 1 — Token system & theme foundation

Goal: a token-based visual foundation that replaces the old color/shadow approach.

- [ ] Audit existing styles/tokens (`packages/dodo-ui/src/lib/styles/`) and component inventory (reference only).
- [ ] Research & pick reference baseline (Radix Colors/Themes, Open Props, M3, etc.) and record in ADR. (MUI = component/feature variety reference only; not styling reference. M3 = token/role/behavior reference, not visual target.)
- [ ] Define token architecture (CSS custom properties, naming, layers):
  - [ ] Color scales (Radix-style 1–12) + alpha scales.
  - [ ] Semantic color roles (`bg`, `bg-subtle`, `ui`, `ui-hover`, `border`, `solid`, `solid-hover`, `text`, `text-muted`, etc.) mapped to conditions: `primary`, `neutral`, `success`, `warning`, `error`, `info`.
  - [ ] Spacing/size scale.
  - [ ] Radius scale.
  - [ ] Typography tokens (family, size, line-height, weight).
  - [ ] Shadow tokens (reduced/minimal set).
  - [ ] Motion tokens (duration/easing), z-index, breakpoints/container sizes.
- [ ] Implement light/dark themes using modern CSS (`light-dark()` / token switching) with Radix color values.
- [ ] Provide customization hooks:
  - [ ] Override by setting CSS variables.
  - [ ] Accent/semantic color mapping overridable (custom colors later).
- [ ] Establish CSS architecture: cascade layers, reset, base, tokens, utilities (minimal), components.
- [ ] Export CSS entrypoints (consumers do not need Sass).
- [ ] Document token naming/usage in-repo.

## Milestone 2 — Package consolidation & tooling

Goal: one core package, clean build, modern DX.

- [ ] Design new package layout (single core). Decide fate of `dodo-core-attributes`.
- [ ] Merge `dodo-ui`, `dodo-ui-bits`, `dodo-ui-date`, `dodo-ui-numeric` into core (or new structure) with clear subpath exports.
- [ ] Keep Bits UI as dependency/base for primitives.
- [ ] Ensure exports are ESM/Svelte-friendly; CSS exported as plain CSS.
- [ ] Set up Changesets fresh for v2 (no old changelog import).
- [ ] Update Storybook/dev tooling for the new structure.
- [ ] Add/adjust lint, typecheck, tests.

## Milestone 3 — Core component rebuild

Goal: redesigned, token-driven, accessible components.

- [ ] Define component inventory & priority (use old components as reference).
- [ ] Build layout/primitives first (Box/Stack/Flex/Grid/Text/Surface or equivalents) — only if intentionally designed (no utility-class API).
- [ ] Form controls: Button, IconButton, Input, Textarea, Checkbox, Radio, Switch, Select, Slider, etc.
- [ ] Feedback: Alert/Callout, Badge, Toast, Progress, Spinner, Tooltip.
- [ ] Overlay/navigation: Dialog, Popover, Dropdown/Menu, Tabs, Accordion.
- [ ] Date/time: DatePicker / date inputs (Bits UI based) merged into core.
- [ ] Numeric: formatted numeric input merged into core.
- [ ] All components support density modes + theme tokens + a11y baseline.

## Milestone 4 — Density/layout modes

- [ ] Implement global density provider/context (`compact | normal | comfortable`).
- [ ] Allow local override via provider/nested context.
- [ ] Wire density tokens into component sizing/spacing.
- [ ] Document usage.

## Milestone 5 — Docs & homepage (rebuilt)

- [ ] Decide docs stack (rebuild from scratch).
- [ ] New homepage.
- [ ] Component docs with examples, props, tokens, a11y notes.
- [ ] Theming/customization docs (tokens, dark/light, density, custom colors).
- [ ] Migration notes (v1 -> v2 breaking changes) when ready.

## Milestone 6 — Data grid (separate sub-repo later)

- [ ] Define data-grid scope/API as a follow-up.
- [ ] Create separate sub-repo/package when core is stable.

## Cross-cutting backlog

- [ ] A11y audit pass (keyboard, focus visible, labels, ARIA, contrast).
- [ ] Visual regression/story coverage.
- [ ] Performance sanity check (bundle/CSS size).
- [ ] Deprecation plan for old `@flightlesslabs/dodo-ui-*` packages.

## Notes / environment

- Node 26 required (`.nvmrc`). The `skills` CLI (`npx skills add ...`) currently requires Node >=22.20; on this PC Node was 21.x so skills were copied manually. Skills are committed under `.agents/skills/`.
- SSH clone of `git@github.com:flightlesslabs/dodo-ui.git` may fail on PCs without SSH keys; HTTPS clone works, but keep `origin` as the SSH URL per project convention when possible.
- Old local reference folder may be named `dodo-ui` next to this repo.
