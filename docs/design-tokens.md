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
- **Font choice is user-controlled**: Dodo UI must support both normal/static fonts and variable fonts. Do not bundle or require a specific font.
- **Font family slots (3)**: `--dodo-ui-font-primary` (main UI/body), `--dodo-ui-font-secondary` (headings/expressive; defaults to primary), `--dodo-ui-font-mono` (code/technical). Default stacks are system-safe fallbacks.
- **Defaults (recommended)**:
  - `--dodo-ui-font-primary: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";`
  - `--dodo-ui-font-secondary: var(--dodo-ui-font-primary);`
  - `--dodo-ui-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;`
- **Font sizes**: rem-based fixed scale (primitive tokens), e.g. `--dodo-ui-font-size-1..9` (12/14/16/18/20/24/30/36/48px rem equivalents).
- **Line heights**: primitive tokens (e.g. `1, 1.25, 1.375, 1.5, 1.625`) with semantic use (controls tight, body readable).
- **Font weights**: semantic named tokens with numeric values (`regular 400, medium 500, semibold 600, bold 700`). Values must work for static fonts; variable-font users may tune to intermediate values (e.g. 450).
- **Letter spacing**: minimal set (`tight / normal / wide`).
- **Variable-font support rules**:
  - Use standard CSS properties first (`font-weight`, `font-stretch`, `font-style`, `font-optical-sizing`).
  - Do not require `font-variation-settings`; keep it as an escape hatch only for custom axes.
  - `font-optical-sizing: auto` may be used as a default where appropriate (safe no-op when unsupported).
  - No custom-axis tokens in core (font-specific).
- **Semantic text roles** (small layer as needed): body/label/heading/caption map to primitives (font/size/line-height/weight/tracking).

### 3. Spacing / Density (locked)
- **Unit:** rem-based. Base grid = `4px = 0.25rem` (`1rem = 16px` assumption).
- **Primitive scale:** fixed CSS vars `--dodo-ui-space-*` (public contract). No inline `calc(var(--space-1) * n)` in components.
  - `--dodo-ui-space-0: 0rem` (0)
  - `--dodo-ui-space-0-5: 0.125rem` (2px)
  - `--dodo-ui-space-1: 0.25rem` (4px)
  - `--dodo-ui-space-1-5: 0.375rem` (6px)
  - `--dodo-ui-space-2: 0.5rem` (8px)
  - `--dodo-ui-space-2-5: 0.625rem` (10px)
  - `--dodo-ui-space-3: 0.75rem` (12px)
  - `--dodo-ui-space-4: 1rem` (16px)
  - `--dodo-ui-space-5: 1.25rem` (20px)
  - `--dodo-ui-space-6: 1.5rem` (24px)
  - `--dodo-ui-space-8: 2rem` (32px)
  - `--dodo-ui-space-10: 2.5rem` (40px)
  - `--dodo-ui-space-12: 3rem` (48px)
  - `--dodo-ui-space-16: 4rem` (64px)
- **Semantic tokens:** components consume semantic/control tokens (e.g. `--dodo-ui-button-px-md`, `--dodo-ui-button-gap-md`) that map to the scale. Promote repeated/meaningful values to tokens.
- **Density:** `comfortable` / `compact` via `DodoProvider` (`data-density` or equivalent scope). Density is applied by overriding semantic/component spacing tokens, **not** by globally multiplying all spacing.
- **Rules:**
  - No ad-hoc spacing math in component styles; `calc()` only for local layout math (e.g. `100% - ...`), not for defining/consuming the spacing scale.
  - Borders remain px (`1px`/`2px` etc.), not spacing-scale tokens.
  - Button prefix/suffix rule: icon-label gap <= icon-to-outer-edge padding (icon stays attached to content).

### 4. Sizing
- Component heights/sizes (sm/md/lg etc.), icon sizes, control min hit area.

### 5. Radius (roundness)
- Radius scale (none/sm/md/lg/full or numeric). Used heavily by Button.

### 6. Border / Stroke
- Border widths, border colors (semantic), focus ring width/style/offset.

### 7. Shadow / Elevation (locked direction, simple)
- **Outer shadow scale (tokens):** `none, sm, md, lg, xl, 2xl` (theme-aware). Simple 2-layer shadows (key + ambient).
  - `sm`: subtle lift (buttons/small surfaces)
  - `md`: raised cards/panels
  - `lg`: floating UI (dropdown/select/popover/tooltip surfaces)
  - `xl`: modal/dialog/drawer
  - `2xl`: highest overlay/emphasis (rare)
- **Inner highlight (separate token/prop):** `none, subtle, strong` (composable with outer shadow).
- **Dark mode:** shadows are theme-aware. Do not rely on shadow alone in dark mode; combine **shadow + surface/bg elevation lift + subtle edge/highlight/border** (token-driven).
- **Light mode:** shadow communicates most elevation; surface bg stays mostly stable.
- **Component props may expose subsets** (e.g. Button uses `none/sm/md/lg`; overlay components may default to `lg/xl`).
- **Animation:** shadow transitions are subtle/short (`120-180ms`), only between nearby levels; respect `prefers-reduced-motion`. For small UI surfaces `box-shadow` transition is acceptable.

### 8. Motion (locked direction)
- **Durations (tokens):** `--dodo-ui-duration-fast: 120ms`, `--dodo-ui-duration-normal: 180ms`, `--dodo-ui-duration-slow: 240ms`.
- **Easing (tokens):** `--dodo-ui-ease-standard` (default UI), `--dodo-ui-ease-in-out`, `--dodo-ui-ease-emphasized` (sparingly).
- **Transition presets:** color/bg/border fast; shadow normal; avoid flashy/bouncy motion by default.
- **Reduced motion:** required. Under `prefers-reduced-motion: reduce`, disable/reduce non-essential motion (durations to 0ms or minimal) and avoid continuous decorative animation.
- **Performance:** animate cheap properties where possible (`opacity`, `transform`); `box-shadow` transitions allowed for small surfaces.

### 9. Z-index / Layers (UI layering) (locked, simple)
Semantic scale (tokens), modest values so host apps can coexist; components use tokens, never hardcoded z-index.

```scss
--dodo-ui-z-hide: -1;
--dodo-ui-z-base: 0;
--dodo-ui-z-raised: 10;      /* sticky/raised local UI */
--dodo-ui-z-dropdown: 1000;  /* select/menu/popover/tooltip anchored surfaces */
--dodo-ui-z-overlay: 1100;   /* backdrop/scrim */
--dodo-ui-z-modal: 1200;     /* dialog/drawer */
--dodo-ui-z-toast: 1300;     /* toast/notifications */
--dodo-ui-z-tooltip: 1400;   /* tooltip topmost */
```

Rules:
- Z-index is separate from shadow (stacking != elevation).
- Only overlay/floating components use high layers; normal layout stays at `base/raised`.
- Tokens are overridable by consumers if their app needs a different scale.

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

## Locked initial defaults (foundation)

These are sensible starting defaults (tunable during implementation).

### Focus ring
- `--dodo-ui-focus-ring-color`: semantic focus color (primary-derived)
- `--dodo-ui-focus-ring-width`: `2px`
- `--dodo-ui-focus-ring-offset`: `2px`
- `--dodo-ui-focus-ring-style`: `solid`
- Always use `:focus-visible` (not `:focus`).

### Disabled
- `--dodo-ui-opacity-disabled`: `0.5`
- Disabled controls use `cursor: not-allowed` and suppress hover/active visual changes.

### Radius
- `none`: `0`
- `sm`: `0.25rem` (4px)
- `md`: `0.5rem` (8px)
- `lg`: `0.75rem` (12px)
- `full`: `9999px`

### Border widths
- `thin`: `1px`
- `md`: `2px`
- `thick`: `3px`

### Control heights (initial)
- `sm`: `2rem` (32px)
- `md`: `2.5rem` (40px)
- `lg`: `3rem` (48px)
- Min hit target target: >= 40px where practical (md/lg satisfy by default).

### Icon sizes (initial)
- `sm`: `1rem` (16px)
- `md`: `1.25rem` (20px)
- `lg`: `1.5rem` (24px)
- `inherit`: `1em` / current font size

### Overlay/backdrop
- `--dodo-ui-overlay-backdrop`: black alpha token (initial e.g. `rgb(0 0 0 / 0.5)`, tuned per theme)

### Semantic color roles (minimum set)
- Palette layer: Radix scales (Gray + chosen accent/status scales).
- Semantic layer (component-facing): `bg`, `bg-subtle`, `surface`, `surface-raised`, `border`, `border-subtle`, `text`, `text-muted`, `text-inverse`, `focus-ring`, plus per-intent roles (`primary/success/warning/danger/info/neutral`) with `solid`, `solid-hover`, `solid-active`, `solid-fg` (on-color), `soft`, `soft-hover`, `soft-active`, `soft-fg`, `border`, `border-strong`.

## Open design questions

- Exact Radix scale -> semantic role mapping table (step-by-step).
- Root theme application behavior for portals (`:root/html` vs wrapper-only) — confirm during scaffold.
- Which tokens are public/stable vs internal.

## Naming decision

- Color tokens use the `color` segment: `--dodo-ui-color-*` (e.g. `--dodo-ui-color-primary-solid`).
