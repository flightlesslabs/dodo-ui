> **Internal spec (dev notes).** Not user-facing docs. Source of truth for public API = code/types + Storybook stories + `docs/ai/component-manifest.json` (and generated `packages/dodo-ui/public/llms.txt`).

# Icon (spec draft)

Status: **planned (3rd component, supports Button/DodoProvider)**

Category: `Media`

## Purpose

Reusable icon component for Dodo UI. Standardizes icon sizing, color, accessibility, and internal icon role mapping.

## Core ideas

- Wrap Iconify for direct icon usage (`name="ph:plus"`).
- Support semantic icon roles (`role="calendar"`) resolved via DodoProvider/default role map.
- Allow custom user icons (non-Iconify / local SVG / custom component) via `children` snippet.
- Internal Dodo UI components must use **roles**, not hardcoded icon names.

## API (draft)

```ts
export type IconProps = {
  /** Direct Iconify icon name, e.g. "ph:plus" */
  name?: string;

  /** Semantic icon role resolved from role map (DodoProvider/defaults) */
  role?: IconRole;

  /** Custom icon content (SVG/component). Used when no name/role or as explicit custom mode. */
  children?: Snippet;

  /** Size token. `inherit` follows surrounding text/button size. */
  size?: 'sm' | 'md' | 'lg' | 'inherit'; // default: 'inherit'

  /** Accessible label. If omitted, icon is treated as decorative (aria-hidden). */
  label?: string;

  /** Optional spin animation (useful for loading spinners). */
  spin?: boolean; // default: false

  class?: string;
  // + rest forwarded
};
```

## Resolution rules (draft)

- Priority (proposed): `children` (custom) > `name` (direct Iconify) > `role` (mapped).
- If `role` is used, resolve through DodoProvider `iconRoles` merged over `defaultIconRoles`.
- If no `label`, render decorative (`aria-hidden="true"`, no accessible name).
- If `label` is provided, expose accessible name.

## Icon roles (tokenized internal icons)

- Maintain a central `defaultIconRoles` map.
- Role value supports style variants (sub-roles):
  - `line` required (base/fallback)
  - `solid`, `duotone`, `color` optional
- Resolve by `iconStyle` (from prop/context/provider), fallback to `line` (then any available).
- Export role map/types for users.
- DodoProvider accepts partial `iconRoles` override/extension.
- Internal components use roles only (examples): `close`, `check`, `spinner`, `chevron-down`, `calendar`, `clear`, `info`, `success`, `warning`, `danger`.

## Custom icon support

1. **Any Iconify set**: pass `name="mdi:home"` / map role to any Iconify name.
2. **Any custom SVG/component**: use `Icon` `children` snippet, or place custom SVG directly in Button `prefix`/`suffix` snippet.
3. Role map values remain strings (Iconify names) in v1; no component refs in role map.

## Integration with Button

- Button `prefix`/`suffix` accept any snippet.
- `Icon` is the default/recommended content for those slots.
- Button provides sizing/alignment via wrapper styles and/or CSS variables so icons inherit button size naturally.

## Open items

- [x] Default icon set for built-in roles: Phosphor (`ph:`) confirmed.
- [x] Default `iconStyle`: `"line"`.
- [ ] Final role list (start minimal, grow with components).
- [ ] `spin` implementation (CSS animation token) and reduced-motion behavior.
- [ ] Package/dependency choice for Iconify integration (`@iconify/svelte` likely).
- [ ] Keep v1 color as inherit/currentColor only (confirmed) — revisit only if needed.

## Token dependencies

- icon size tokens
- color (`currentColor` default)
- motion (spin)

## Files (planned, per skill)

`src/lib/components/<Category>/Icon/`
- `Icon.svelte`
- `Icon.scss`
- `Icon.stories.ts`
- `Icon.test.ts`
