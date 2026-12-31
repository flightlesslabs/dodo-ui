> **Internal spec (dev notes).** Not user-facing docs. Source of truth for public API = code/types + Storybook stories + `docs/ai/component-manifest.json` (and generated `packages/dodo-ui/public/llms.txt`).

# Button (spec)

Status: **implemented (v1, polishing)**

Category: `Actions`

## Purpose

Primary action component for Dodo UI. Wraps Bits UI Button behavior internally, but exposes a Dodo-owned API.

## When to use

- Trigger an action (save, submit, confirm, open dialog)
- Navigation when rendered as an anchor (`href` provided)

## API (implemented)

```ts
export type ButtonVariant = 'solid' | 'soft' | 'ghost' | 'surface';
export type ButtonColor = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';
export type ButtonCornerShape = 'round' | 'squircle';
export type ButtonShadow = 'none' | 'sm' | 'md' | 'lg';
export type ButtonHighlight = 'none' | 'subtle' | 'strong';
export type ButtonBorder = boolean | 'solid' | 'dashed';
export type ButtonBorderColor = 'role' | 'neutral';

export type ButtonProps = {
  children?: Snippet;
  prefix?: Snippet;
  suffix?: Snippet;
  variant?: ButtonVariant;          // default: solid
  color?: ButtonColor;              // default: primary
  size?: ButtonSize;                // default: md
  radius?: ButtonRadius;            // default: follows size (control radius token)
  cornerShape?: ButtonCornerShape;  // default: round (token/progressive enhancement)
  shadow?: ButtonShadow;            // default: none
  highlight?: ButtonHighlight;      // default: none
  border?: ButtonBorder;            // default: false (true/'solid' or 'dashed')
  borderColor?: ButtonBorderColor;  // default: role (`neutral` keeps border gray)
  loading?: boolean;                // default: false
  fullWidth?: boolean;              // default: false
  disabled?: boolean;
  class?: string;
  style?: string;
  ref?: HTMLElement | null;         // bindable
  href?: string;                    // anchor mode
  type?: 'button' | 'submit' | 'reset'; // button mode
} & HTMLButtonAttributes | HTMLAnchorAttributes passthrough (conflicting keys omitted);
```

Notes:
- `ButtonProps` extends native button/anchor attributes (via `HTMLButtonAttributes` / `HTMLAnchorAttributes`) with Dodo-controlled keys omitted, so common attrs like `id`, `aria-*`, `data-*`, `form`, `onclick`, `target`, `rel` pass through.
- `style` is merged with `cornerShape` (corner-shape sets `--dodo-ui-corner-shape`).
- Border width and border emphasis are global/provider concerns (`--dodo-ui-control-border-width`, `DodoProvider borderTone`).

## Behavior

- Anchor mode when `href` is present; button mode otherwise.
- `loading` shows spinner (Icon role), keeps label visible, sets `aria-busy`, and blocks interaction.
- For custom loading announcements, you can pass `aria-label` (e.g. `aria-label="Saving…"` while loading).
- Focus visible ring uses tokenized focus styles.
- Respects reduced motion.

## Tokens

Uses Dodo semantic tokens (`--dodo-ui-color-*`, control size/radius/gap/padding, radius, shadow, focus ring, motion).

## Examples

```svelte
<Button variant="solid" color="primary">Save</Button>
<Button color="secondary">Secondary</Button>
<Button variant="soft" color="primary" border borderColor="neutral">Neutral border</Button>
<Button variant="ghost" color="primary" border="dashed">Dashed border</Button>
<Button loading>Loading</Button>
<Button href="/docs">Docs</Button>
```

