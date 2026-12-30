# Decisions

Confirmed decisions for Dodo UI v2. Update this file when a decision is made or changed.

## Product / scope

- **Repo/workspace**: `dodo-ui-v2` is a clean restart (breaking changes OK).
- **Package name/scope**: `@flightlesslabs/dodo-ui` (keep name; v2 is a breaking major). Scope stays `@flightlesslabs/*`.
- **Structure**: Monorepo structure now (future packages like data grid possible). Core package: `packages/dodo-ui`.
- **Docs**: Storybook-only documentation. Deploy to GitHub Pages at `https://flightlesslabs.github.io/dodo-ui/*` (base path required). No separate docs app. Homepage update later.
- **Storybook quality rule**: every public component must have full prop documentation in Storybook (all props documented) and plenty of meaningful examples/stories (variants, states, sizes, real use cases, edge cases). No useless/filler examples. Agent writes this documentation.
- **Storybook code rule**: copy code must be correct and match the rendered story. No fake/mismatched code, no copying another component's snippet. If a story renders multiple components, the code shows those same components.
- **Changesets (rule)**: Use Changesets. For **every change**, the agent must add a changeset `.md` entry (no hand-written changesets by user). Agent also handles versioning flow when requested.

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
- Global scope is explicit (`<DodoProvider global>`). Local/nested providers are context-only.

## Design tokens

- **Token contract**: namespaced CSS variables `--dodo-ui-*` with sensible defaults in `src/lib/styles/tokens.scss`.
- **Token value references**: may copy/adapt established values from Tailwind / Open Props / Radix as reference. Do not install these systems.
- **Color direction**: Radix Colors as reference/base mapping.
- **Color architecture**: semantic tokens for components + Radix scale as palette layer underneath.
- **Color token naming**: `--dodo-ui-color-*` (includes `color` segment).
- **Neutral gray**: Radix `Gray` scale.
- **Color mapping (locked)**: Primary = Radix Indigo, Neutral = Radix Gray, Success = Radix Green, Warning = Radix Amber, Danger = Radix Red, Info = Radix Blue.
- **Dark mode mechanism**: `data-theme="light" | "dark"` on provider wrapper + `color-scheme`. Nestable/local overrides supported.
- **Color customization v1**: CSS variables as primary contract + provider escape hatch (typed override object mapping to CSS vars). No Vite plugin (not planned as primary path; global/local customization stays CSS-var + DodoProvider based).
- **Overrides API (v1)**: `DodoProvider` accepts `overrides={{ colors, radius, font, tokens }}`. `colors` accepts role scales (12-step, array/object, or `{light,dark}`) mapped to palette + semantic `--dodo-ui-color-*` vars; `radius`/`font` map to friendly tokens; `overrides.tokens` (and top-level `tokens`) remain raw escape hatches. Merge: generated overrides < manual tokens.
- **Locked initial defaults**: focus ring (`2px` width, `2px` offset, solid, primary-derived color), disabled opacity `0.5`, radius (`0/0.25rem/0.5rem/0.75rem/9999px`), border widths (`1px/2px/3px`), control heights (`2rem/2.5rem/3rem`), icon sizes (`1rem/1.25rem/1.5rem`), overlay backdrop black-alpha, semantic color role minimum set. (All tunable during implementation.)
- **Spacing (locked)**: rem-based fixed scale (`4px = 0.25rem` base). Primitives `--dodo-ui-space-*` (`0, 0-5, 1, 1-5, 2, 2-5, 3, 4, 5, 6, 8, 10, 12, 16`). Components consume semantic/control tokens mapped to the scale. No inline spacing calc chains in components (`calc()` only for local layout math). Density (`comfortable/compact`) remaps semantic/component spacing tokens via scope, not global multiplication. Borders stay px.
- **Typography (locked direction)**: user chooses font (static or variable); Dodo UI bundles no fonts. Font slots: `--dodo-ui-font-primary` (UI/body), `--dodo-ui-font-secondary` (headings/expressive, defaults to primary), `--dodo-ui-font-mono` (code) with system-safe fallback stacks. Rem font-size scale, semantic weight tokens (400/500/600/700 defaults, tunable), line-height/letter-spacing primitives, small semantic text roles as needed. Variable-font friendly: standard CSS properties first (`font-weight`/`font-stretch`/`font-style`/`font-optical-sizing`), no required `font-variation-settings`, no custom-axis core tokens.
- **Shadow/elevation (locked, simple)**: theme-aware outer shadow scale `none/sm/md/lg/xl/2xl` (simple 2-layer key+ambient). Inner highlight separate: `none/subtle/strong` (composable). Dark mode elevation = shadow + surface bg lift + subtle edge/highlight/border (not shadow alone). Light mode = shadow-led. Components expose subsets (Button: `none/sm/md/lg`; overlays default `lg/xl`).
- **Motion (locked)**: tokens for duration (`fast 120ms / normal 180ms / slow 240ms`) and easing (`standard / in-out / emphasized` sparingly). Subtle functional motion; shadow transitions 120-180ms between nearby levels. `prefers-reduced-motion` required. Prefer `opacity/transform`; `box-shadow` ok for small surfaces.
- **Z-index (locked, simple)**: semantic token scale (`hide/base/raised/dropdown/overlay/modal/toast/tooltip` = -1/0/10/1000/1100/1200/1300/1400). Components use tokens only; z-index separate from shadow.

## Provider (DodoProvider)

- **Name**: `DodoProvider`.
- **Category**: `Layout`.
- **Purpose**: multi-purpose provider (global root + local nested scope).
- **Theme**: `'light' | 'dark' | 'auto'` only. Default `'auto'`. Controlled + `defaultTheme` supported. `theme` is Svelte 5 bindable and `onThemeChange` callback is available. Expose `theme` and `resolvedTheme` via context/store.
- **Density**: `'comfortable' | 'compact'` (default `'comfortable'`), global default + local override.
- **Global/local scope**: `global?: boolean` (default `false`). Only a global provider syncs `dodoTheme` and may apply theme/density to `document.documentElement`. Local providers provide context only (no store/root DOM side effects). Nested `global` inside an existing provider is treated as local.
- **Nesting/inheritance**: nearest provider wins. Local providers inherit parent `theme/density/iconStyle` when not explicitly overridden; `iconRoles` merge over parent/defaults.
- **Global store**: export `dodoTheme` (rune-based global store) usable in `.svelte.ts` (small explicit API). Global uncontrolled provider uses store as source of truth for mode; global provider mirrors state to store. `setResolvedTheme` kept as explicit root-sync action.
- **Context actions**: context exposes `isGlobal` and `setTheme(next)` (nearest-scope action).
- **Wrapper**: provider renders a DOM wrapper (`div`, `display: contents` by default) to scope CSS vars/theme/density.
- **Portals/overlays (future)**: root/global provider can apply theme/density to `document.documentElement` (`applyThemeToRoot`, default true for global). Portaled overlays should still apply `data-theme` on their portal root using `dodoTheme`/context (needed for nested-scope portals).

## Icon system

- **Component**: `Icon` (3rd initial component), category `Media`.
- **API model (Option A)**: supports `name` (direct Iconify), `role` (semantic role map), `children` snippet (custom SVG/component). Priority: `children` > `name` > `role`.
- **Icon roles**: tokenized role map (`defaultIconRoles`), exported. Internal Dodo components must use roles, not hardcoded icon names.
- **Role overrides**: `DodoProvider` accepts partial `iconRoles` override/merge.
- **Icon sub-roles/styles**: `iconStyle` naming. Default `iconStyle`: `"line"`. `line` required + fallback; other styles (`solid`, `duotone`, `color`) optional per role.
- **Default icon set**: Phosphor (`ph:`) (confirmed).
- **Icon delivery**: bundle/download internal role icon data so core components work offline (no runtime API dependency for built-in roles). Install `@iconify/svelte` as a regular dependency (not peer) for public `Icon name="..."` support; internal role icons remain bundled locally.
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
- **Spacing (prefix/suffix)**: gap between label and prefix/suffix icon <= gap between that icon and the button outer edge (icon stays visually attached to content, not floating in padding).
- **Behavior**: `loading`, `disabled`, `fullWidth`, `href` (link mode), default `type="button"`, focus ring always on `:focus-visible`, motion tokens + reduced-motion support.
- **Loading visual**: when `loading=true`, show role-based `spinner` icon in prefix (or loading indicator) + keep label visible + `aria-busy` + block interaction.
- **Icon-only**: no `iconOnly` prop on Button; separate `IconButton` later. Prefix/suffix supported.
- **Class helper**: export `cn` utility for library users.

## Shared styling strategy

- Share tokens + SCSS mixins + TS types (when reused by 2+ components).
- Do not use global un-anchored utility classes (conflicts with hashira selector anchoring rule).
- Reuse same visual prop names/types/mixins for future `IconButton` etc.

