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
export type ButtonColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';
export type ButtonShadow = 'none' | 'sm' | 'md' | 'lg';
export type ButtonHighlight = 'none' | 'subtle' | 'strong';
export type ButtonBorderTone = 'soft' | 'strong';
export type ButtonBorderStyle = 'solid' | 'dashed' | 'dotted' | 'double';
export type ButtonBorderWidth = 'thin' | 'md' | 'thick';
export type ButtonBorderColor = 'role' | 'neutral';

export type ButtonProps = {
  children?: Snippet;
  prefix?: Snippet;
  suffix?: Snippet;
  variant?: ButtonVariant;      // default: solid
  color?: ButtonColor;          // default: primary
  size?: ButtonSize;            // default: md
  radius?: ButtonRadius;        // default: md
  shadow?: ButtonShadow;        // default: none
  highlight?: ButtonHighlight;  // default: none
  border?: boolean;             // default: false
  borderTone?: ButtonBorderTone;    // default: soft
  borderStyle?: ButtonBorderStyle;  // default: solid
  borderWidth?: ButtonBorderWidth;  // default: thin
  borderColor?: ButtonColorRole;    // default: role (`neutral` keeps border gray)
  loading?: boolean;            // default: false
  fullWidth?: boolean;          // default: false
  disabled?: boolean;
  class?: string;
  href?: string;                // anchor mode
  type?: 'button' | 'submit' | 'reset'; // button mode
};
```

## Behavior

- Anchor mode when `href` is present; button mode otherwise.
- `loading` shows spinner (Icon role) and blocks interaction.
- Focus visible ring uses tokenized focus styles.
- Respects reduced motion.

## Tokens

Uses Dodo semantic tokens (`--dodo-ui-color-*`, radius, shadow, control spacing, focus ring, motion).

## Examples

```svelte
<Button variant="solid" color="primary">Save</Button>
<Button variant="soft" color="primary" border borderColor="neutral">Soft neutral border</Button>
<Button loading>Loading</Button>
<Button href="/docs">Docs</Button>
```

