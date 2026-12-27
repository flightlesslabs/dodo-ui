# Design Tokens

Goal: a token-driven design system. Components should consume tokens (CSS custom properties) rather than hardcoded values.

## Direction (confirmed/proposed)

- **Colors**: Radix Colors (proposed). https://www.radix-ui.com/colors
- **Icons**: Iconify (proposed). https://iconify.design/
- **Token contract**: namespaced CSS variables (`--dodo-ui-*`) with sensible defaults (per hashira-svelte-ui skill). (Prefix to be confirmed.)
- **Theming**: must support at least local theme via `DodoProvider`; global/system behavior TBD.
- **Reference sources for values**: Tailwind / Open Props / Radix scales may be used as *reference* for established values (e.g. shadows, spacing, radii, motion). Do not install these systems; copy/adapt values into our own token definitions.

## Token categories to define

### 1. Color (priority)
- **Palette layer** (raw scales): Radix color scales (gray + accent/status scales). Decide which scales we ship.
- **Semantic/role layer** (component-facing): e.g. `bg`, `fg`, `border`, `primary`, `secondary`, `neutral`, `danger/safe/warning`, `focus-ring`, surface levels.
- **Modes**: light/dark (and how they map). Radix provides light/dark scales; decide mapping strategy.
- **Alpha/overlay colors**: for shadows/overlays/backdrops.
- Notes to decide: do we keep v1-style 50-950 scale names or adopt Radix step naming (1-12) under the hood?

### 2. Typography
- Font family (sans/mono), font sizes, line heights, font weights, letter spacing.
- Text styles/roles (body, label, heading, caption) — optional layer.

### 3. Spacing / Density
- Spacing scale (e.g. 4/8px-based or numeric scale).
- Density modes driven by `DodoProvider` layout: `Comfortable` / `Compact` (affects component padding/gaps/sizes). Define how density maps to tokens.

### 4. Sizing
- Component heights/sizes (sm/md/lg etc.), icon sizes, control min hit area.

### 5. Radius (roundness)
- Radius scale (none/sm/md/lg/full or numeric). Used heavily by Button.

### 6. Border / Stroke
- Border widths, border colors (semantic), focus ring width/style/offset.

### 7. Shadow / Elevation
- Outer elevation levels (`none/sm/md/lg`) for surfaces/buttons/popovers.
- Inner/inset highlight ("reflection") as a separate token/prop so it can compose with outer shadow.
- **Dark mode**: shadow tokens must be theme-aware (dark backgrounds reduce shadow visibility). Dark-mode values may use stronger opacity and/or pair with edge definition (highlight/border).
- **Surface + elevation**: for `surface`-like surfaces, elevation can affect background in addition to shadow. Recommended rule: **dark mode = lighten surface bg per elevation level; light mode = keep surface bg stable (shadow communicates elevation)**. Implement via elevation-aware surface tokens (not ad-hoc per component).
- Reference starting values from established scales (Tailwind shadow scale, Open Props shadows) and adapt to `--dodo-ui-*`.

### 8. Motion
- Durations, easing curves, transition presets. Respect `prefers-reduced-motion`.

### 9. Z-index / Layers (UI layering)
- Z-index scale for overlay/popover/modal/toast (for future components).

### 10. Icons
- Icon sizes, icon color inheritance (`currentColor`), stroke width conventions.
- Integration approach (see below).

### 11. Opacity / State
- Disabled opacity, hover/active overlays or alpha steps, focus opacity.

### 12. Breakpoints (optional / later)
- Responsive breakpoints if/when layout components need them.

## Icon system (to design)

- **Library direction**: Iconify.
- Decisions needed:
  - Integration: `@iconify/svelte` (runtime, flexible) vs static/bundled icon data (smaller/explicit) vs a hybrid.
  - Which icon set(s) as default (e.g. Lucide, Phosphor, Tabler, Radix Icons) and whether consumers can use any Iconify set.
  - Wrapper component? (e.g. `Icon` component) with token-driven `size`/`color`.
  - How Button consumes icons (prefix/suffix slots accept any snippet vs an `icon` prop).

## Open design questions

- Semantic token naming convention (e.g. `--dodo-ui-color-primary-...` vs `--dodo-ui-primary-...`).
- How to expose Radix scales while keeping a stable semantic API.
- Dark mode mechanism: class/data attribute on provider (`.dodo-theme--dark` / `[data-theme="dark"]`) and CSS variable overrides.
- How `Compact` vs `Comfortable` changes tokens (global multiplier vs per-component density tokens).
- Which tokens are public/stable vs internal.
