# Button (spec draft)

Status: **planned (first component)**

## Purpose

Core interactive button component. Intentionally "over-engineered" in the first pass to exercise and validate design tokens.

## Base / implementation direction

- Use **Bits UI `Button.Root`** as the internal base (internal dependency, not exposed in public API). It provides button/anchor polymorphism and baseline behavior.
- Wrap it with Dodo UI styling/tokens/API. Do not leak Bits UI types.
- Forward rest props/attributes to the underlying Bits UI/root element (so consumers can pass native attrs like `onclick`, `form`, `aria-*`, `data-*`, `target`, `rel`, etc.).
- Still explicitly declare/own key props in `ButtonProps` for DX and behavior control (`type`, `href`, `disabled`, `loading`, `ref`, `class`, design props).

## Decisions (confirmed)

- **Variants**: `"solid" | "soft" | "ghost" | "surface"` (no `outline` variant).
- **Colors**: `"primary" | "neutral" | "success" | "warning" | "danger" | "info"`.
- **Sizes**: `"sm" | "md" | "lg"`.
- **Radius**: `"none" | "sm" | "md" | "lg" | "full"`.
- **Shadow (outer)**: `"none" | "sm" | "md" | "lg"` (default `"none"`).
- **Highlight (inner reflection)**: `"none" | "subtle" | "strong"` (default `"none"`). Composes with outer shadow.
- **Border**: boolean, default `false` (explicit; no inferred border).
- **Border style**: `"solid" | "dashed" | "dotted" | "double"` (default `"solid"`).
- **Border tone (strength)**: `"soft" | "strong"` (default `"soft"`).
- **Border width**: `"thin" | "md" | "thick"` (default `"thin"`).
- **Icon-only**: no `iconOnly` prop on Button; create a separate `IconButton` component later if needed. Button will still support `prefix`/`suffix` slots.
- **Link mode**: supported via `href` (Bits UI handles anchor/button switch).
- **Loading**: yes (`loading` prop; blocks interaction, sets `aria-busy`, keeps label visible). Show role-based `spinner` icon in prefix/loading position while keeping label visible.
- **Focus ring**: always visible on `:focus-visible`, token-driven.
- **Class merging**: provide and export `cn` helper for library users.
- **Default type**: `type="button"` when rendering as button (avoid accidental form submits).
- **Motion**: transitions use motion tokens and respect `prefers-reduced-motion`.
- **Text color**: no hardcoded white; use contrast/on-color tokens.
- **Spacing (prefix/suffix)**: the gap between button content (label) and a prefix/suffix icon must be <= the gap between that icon and the button's outer edge (left/right padding). The icon should feel attached to the content, not centered in the padding.

## Border behavior (confirmed)

- `border={false}` by default for all variants.
- When `border={true}`:
  - `solid`: uses a contrast/on-solid border color (token-driven, e.g. constant/light contrast). `borderTone` controls strength/opacity (soft = subtle, strong = crisp).
  - `soft`: uses role-tinted border color.
  - `ghost`: uses role-tinted border color.
  - `surface`: uses neutral/role border token (themed).
- `borderTone` controls border color intensity/strength.
- `borderStyle` controls line style.
- `borderWidth` controls thickness.

## Props (draft)

```ts
export type ButtonProps = {
  // content
  children?: Snippet;
  prefix?: Snippet;
  suffix?: Snippet;

  // visual
  color?: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'; // default: 'primary'
  variant?: 'solid' | 'soft' | 'ghost' | 'surface'; // default: 'solid'
  size?: 'sm' | 'md' | 'lg'; // default: 'md'
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full'; // default: 'md'
  shadow?: 'none' | 'sm' | 'md' | 'lg'; // default: 'none'
  highlight?: 'none' | 'subtle' | 'strong'; // default: 'none'

  // border
  border?: boolean; // default: false
  borderTone?: 'soft' | 'strong'; // default: 'soft'
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'double'; // default: 'solid'
  borderWidth?: 'thin' | 'md' | 'thick'; // default: 'thin'

  // behavior
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset'; // default: 'button' (button mode)
  href?: string; // link mode

  // standard
  class?: string;
  ref?: HTMLElement | null; // bindable (concrete element type TBD with Bits UI)
  // ...rest native attributes forwarded to underlying element
};
```

## State behavior (draft)

| Variant | Rest | Hover | Active | Focus-visible | Disabled |
|---|---|---|---|---|---|
| `solid` | role bg + on-color text | darker/stronger bg | darkest bg | focus ring token | reduced opacity, no interaction |
| `soft` | tinted bg + role text | stronger tint | strongest tint | focus ring token | reduced opacity, no interaction |
| `ghost` | transparent + role text | tint bg appears | stronger tint | focus ring token | reduced opacity, no interaction |
| `surface` | surface bg + role/neutral text | subtle tint/shade | stronger tint/shade | focus ring token | reduced opacity, no interaction |

Notes:
- Use token-driven state colors (Radix steps are a good reference/mapping source).
- Solid uses contrast/on-color text token (not hardcoded white).
- Disabled combines with `loading` (loading blocks interaction and sets `aria-busy`).

## Open items

- [ ] Final prop/type naming for ref and polymorphic typing with Bits UI.
- [ ] Exact token mapping per color+variant+state.
- [ ] Dark mode shadow/elevation strategy (confirmed direction, values TBD).
- [ ] IconButton as separate component (future).

## Token dependencies

- color (semantic + state: hover/active/focus/disabled + on-color/contrast)
- spacing/padding (density-aware via DodoProvider)
- typography (font size/weight/line-height)
- radius
- border (width/style/color/tone)
- shadow (outer) + highlight/reflection (inner inset)
- motion (transitions; respect `prefers-reduced-motion`)
- focus ring
- icon sizing / icon color inheritance

## Accessibility notes (must)

- Real `<button>` / `<a>` semantics (via Bits UI).
- Keyboard/focus visible (`:focus-visible` ring).
- `disabled` and `loading` handled correctly (`aria-busy` when loading).
- Default `type="button"` in button mode to avoid accidental form submits.
- Icon-only usage should have accessible name (enforced by `IconButton` component when created).

## Files (planned, per skill)

`src/lib/components/<Category>/Button/`
- `Button.svelte`
- `Button.scss`
- `Button.stories.ts`
- `Button.test.ts`
- `types.ts` or exported type in component (per skill: export `ButtonProps`)
- optional internal subcomponents/helpers only if justified
