---
name: hashira-svelte-ui
description: Apply Hashira rules for Svelte UI component libraries. Use when creating or maintaining reusable Svelte component libraries/packages (design systems, UI kits). Apply together with the base `hashira` skill.
---

# Hashira Svelte UI Library Rules

Rules for Svelte UI component libraries/packages. **Also apply the base `hashira` skill**.

## Scope

- Target: **Svelte + TypeScript UI libraries** (publishable packages).
- Not for SvelteKit apps/routes (use `hashira-svelte` for apps).

## Defaults (MUST)

- Stack: Svelte + TypeScript.
- Package manager: `pnpm`. <!-- customize -->
- Language: TypeScript only.
- Styling: SCSS only (`.scss`), plain files (not module SCSS) for component styles.
- Testing: Vitest (and component tests as applicable).
- Use current LTS-compatible tooling.

## Project Structure (MUST)

Category-first. Group components by UI domain.

```text
src/
  lib/
    components/
      <Category>/
        <Component>/
          Component.svelte
          Component.scss
          Component.stories.ts
          Component.test.ts
          index.ts            # optional per-component export
    styles/                   # shared library styles/tokens/mixins/layers
      layers.scss
      tokens.scss
      reset.scss
    utils/                    # library-level pure helpers (only if needed)
    types/                    # shared public types
    index.ts                  # public package API (barrel)
```

- `src/lib/index.ts` is the public package entrypoint (barrel exports).
- Keep categories clear (`Forms`, `Display`, `Feedback`, `Layout`, `Overlay`, etc.). Category names are `CamelCase` for Storybook friendliness.
- No app-only folders/routes assumptions.

## Component Rules (MUST)

- One component = one clear responsibility.
- Props MUST be fully typed.
- Every shareable/public component MUST export its props type (e.g. `export type ButtonProps = ...`).
- Public props/types MUST be exported from the package public API (`src/lib/index.ts`).
- Forward rest props/attributes to the underlying element where appropriate.
- Avoid app-only dependencies (`$app/*`, route stores, app-specific logic). Library code must be reusable.

## Styling Contract (MUST)

All components use external SCSS (whether public or internal).

- **Base class**: namespaced `<lib>-<Component>` (e.g. `dodo-ui-Button`). Prefix is required.
- **Modifiers**: separate classes.
  - Enum/multi-value: `property--value` (e.g. `color--primary`, `size--normal`, `roundness--2`)
  - Boolean flags: plain class (e.g. `compact`, `outline`)
- **Selectors**: anchor every selector to the base class (e.g. `.dodo-ui-Button.color--primary`). No loose/global selectors.
- **No subpart `__` convention**: if a subpart needs its own styling contract, make it its own component with its own prefixed class and external SCSS.
- **Files/import**: plain `Component.scss` next to `Component.svelte`; import it from the component (`import './Component.scss';`).
- **Layers**: declare global layer order once in `src/lib/styles/layers.scss` (example: `@layer reset, tokens, base, components, utilities;`). Component SCSS uses the layer (`@layer components { ... }`).
- **Class API**: always render base class + modifiers + caller `class` (default `''`).
- **Tokens**: use namespaced CSS variables (e.g. `--dodo-ui-*`). Shared tokens/resets/mixins live in `src/lib/styles/`.

## Public API & Packaging (MUST)

- Barrel-only public exports via `src/lib/index.ts`.
- Exports must remain tree-shakable (ESM, correct `sideEffects`, avoid unintended whole-bundle side effects).
- Keep public API intentional; avoid leaking internal helpers by accident.
- Per-component imported SCSS only (no required central consumer bundle).

## Server Code (MUST)

- Server-only code is generally forbidden in UI libraries, except rare, explicitly justified cases.

## Tests & Docs (MUST)

- Storybook stories/docs for public components.
- Tests for relevant component behavior/props/accessibility-critical logic.
- Run relevant checks (`check`, `lint`, `test`, `build/package`) as applicable.

## Definition of Done (UI Library) (MUST)

- [ ] Component structure follows category-first convention.
- [ ] Props typed and exported; public exports updated.
- [ ] Styling contract followed (prefixed class, anchored selectors, layers, external SCSS).
- [ ] No app-only dependencies; server code not introduced.
- [ ] Stories/tests/checks pass as applicable.
- [ ] Public API remains tree-shakable.