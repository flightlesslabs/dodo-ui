# Decisions

Confirmed decisions for Dodo UI v2. Update this file when a decision is made or changed.

## Product / scope

- **Repo/workspace**: `dodo-ui-v2` is a clean restart (breaking changes OK).
- **Package name/scope**: `@flightlesslabs/dodo-ui` (keep name; v2 is a breaking major). Scope stays `@flightlesslabs/*`.
- **Structure**: Monorepo structure now (future packages like data grid possible). Core package: `packages/dodo-ui`.
- **Docs**: Storybook-only documentation. Deploy to GitHub Pages at `https://flightlesslabs.github.io/dodo-ui/*` (base path required). No separate docs app. Homepage update later.
- **Storybook quality rule**: every public component must have full prop documentation in Storybook (all props documented) and plenty of meaningful examples/stories (variants, states, sizes, real use cases, edge cases). No useless/filler examples. Agent writes this documentation.
- **Changesets**: Use Changesets. Agent writes every changeset `.md` for every change and handles versioning flow. User will not write changesets by hand.

## Tech / tooling

- **Stack**: Svelte 5 + TypeScript UI library.
- **Tooling**: Vite + Svelte + `@sveltejs/package` for packaging + Storybook (`@storybook/svelte-vite`) for dev/docs. No SvelteKit app/routes.
- **Testing/linting**: Vitest (+ Testing Library Svelte), `svelte-check`, ESLint, Prettier (per hashira rules).
- **Package manager**: `pnpm`.
- **Styling**: SCSS only (`.scss`), plain files (not module SCSS). Component styles imported by component.
- **Bits UI**: Internal dependency (not peer). Consumers do not install Bits UI separately. Wrap Bits UI components; do not leak Bits UI types in public API.

## Architecture / API rules

- Follow `hashira` + `hashira-svelte-ui` rules.
- Category-first components: `src/lib/components/<Category>/<Component>/...`
- `src/lib/index.ts` is the only barrel (explicit named exports only).
- Shared code promoted out of component folders goes to appropriate `src/lib/` folder by responsibility (`utils/`, `types/`, `styles/`, `stores/`, `config/` as needed).
- Stores: reactive state only, small explicit API (state + actions), no ad-hoc mutation. State changes go through explicit actions/logic.
- Global scope is one (root provider). Local/nested providers are context-only.

## Design tokens

- **Token contract**: namespaced CSS variables `--dodo-ui-*` with sensible defaults in `src/lib/styles/tokens.scss`.
- **Token value references**: may copy/adapt established values from Tailwind / Open Props / Radix as reference. Do not install these systems.
- **Color direction**: Radix Colors as reference/base mapping.
- **Dark mode mechanism**: `data-theme="light" | "dark"` on provider wrapper + `color-scheme`. Nestable/local overrides supported.
- **Color customization v1**: CSS variables as primary contract + provider escape hatch (typed override object mapping to CSS vars). No Vite plugin now.
- **Shadow/elevation**: theme-aware shadow tokens. `highlight` (inner reflection) is separate from outer `shadow`. Dark mode uses tuned shadows/edge definition; surface elevation may lighten bg in dark mode (token-driven).

## Provider (DodoProvider)

- **Name**: `DodoProvider`.
- **Category**: `Layout`.
- **Purpose**: multi-purpose provider (global root + local nested scope).
- **Theme**: `'light' | 'dark' | 'auto'` only. Default `'auto'`. Controlled + `defaultTheme` supported (+ bindable `theme` ergonomics in Svelte 5). Expose `theme` and `resolvedTheme`.
- **Density**: `'comfortable' | 'compact'` (default `'comfortable'`), global default + local override.
- **Nesting**: nearest provider wins for context. Local provider does not overwrite global store.
- **Global store**: export `dodoTheme` (rune-based global store) usable in `.svelte.ts` (small explicit API). Root provider syncs global store; local providers affect context only.
- **Wrapper**: provider renders a DOM wrapper (`div`, `display: contents` by default) to scope CSS vars/theme/density.
- **Portals/overlays (future)**: modals/toasts may render outside provider wrapper; they should use `dodoTheme`/context to read theme/options and apply `data-theme` + token scope on their portal root. Root provider may also apply global theme to `:root`/`html` (implementation detail to confirm during scaffold).

## Icon system

- **Component**: `Icon` (3rd initial component), category `Media`.
- **API model (Option A)**: supports `name` (direct Iconify), `role` (semantic role map), `children` snippet (custom SVG/component). Priority: `children` > `name` > `role`.
- **Icon roles**: tokenized role map (`defaultIconRoles`), exported. Internal Dodo components must use roles, not hardcoded icon names.
- **Role overrides**: `DodoProvider` accepts partial `iconRoles` override/merge.
- **Icon sub-roles/styles**: `iconStyle` naming. Default `iconStyle`: `"line"`. `line` required + fallback; other styles (`solid`, `duotone`, `color`) optional per role.
- **Default icon set**: Phosphor (`ph:`) (confirmed).
- **Custom icons**: any Iconify set via `name`; any custom SVG/component via `children` snippet or direct slot content.
- **Color**: inherit/currentColor by default for v1 (no `color` prop yet).

## Button (initial component)

- **Base**: Bits UI `Button.Root` (internal), wrapped by Dodo API.
- **Props strategy**: Dodo-owned explicit props + `...rest` forwarded. No Bits UI type leakage.
- **Variants**: `solid | soft | ghost | surface` (no `outline` variant).
- **Colors**: `primary | neutral | success | warning | danger | info`.
- **Size**: `sm | md | lg` (default `md`).
- **Radius**: `none | sm | md | lg | full` (default `md`).
- **Shadow**: `none | sm | md | lg` (default `none`).
- **Highlight (inner reflection)**: `none | subtle | strong` (default `none`).
- **Border**: boolean, default `false`.
- **borderTone**: `soft | strong` (default `soft`).
- **borderStyle**: `solid | dashed | dotted | double` (default `solid`).
- **borderWidth**: `thin | md | thick` (default `thin`).
- **Border behavior**: `solid` uses contrast/on-solid border token when bordered; other variants use role/neutral tinted border tokens. `borderTone` controls strength.
- **Content**: `children`, `prefix`, `suffix` snippets.
- **Behavior**: `loading`, `disabled`, `fullWidth`, `href` (link mode), default `type="button"`, focus ring always on `:focus-visible`, motion tokens + reduced-motion support.
- **Loading visual**: when `loading=true`, show role-based `spinner` icon in prefix (or loading indicator) + keep label visible + `aria-busy` + block interaction.
- **Icon-only**: no `iconOnly` prop on Button; separate `IconButton` later. Prefix/suffix supported.
- **Class helper**: export `cn` utility for library users.

## Shared styling strategy

- Share tokens + SCSS mixins + TS types (when reused by 2+ components).
- Do not use global un-anchored utility classes (conflicts with hashira selector anchoring rule).
- Reuse same visual prop names/types/mixins for future `IconButton` etc.
