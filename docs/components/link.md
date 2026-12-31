> **Internal spec (dev notes).** Not user-facing docs. Source of truth for public API = code/types + Storybook stories + `docs/ai/component-manifest.json` (and generated `packages/dodo-ui/public/llms.txt`).

# Link (spec draft)

Status: **planned (alongside Button, over-engineered like Button)**

Category: `Actions` (or `Typography/Navigation` — confirm; default to `Actions` for now since it shares Button behavior)

## Purpose

Anchor-first interactive link component. Looks like a link, but uses the same Bits UI button primitive for consistent semantics/behavior.

## Core behavior

- **Anchor-first**: primary use is navigation (`href`).
- Renders as anchor when `href` is present; can render as button for action-only use (`onclick`, no `href`) via Bits UI Button base.
- Uses Bits UI `Button.Root` internally (no Bits UI type leakage).

## Visual direction (draft)

- Default look: inline/text link style (not filled button).
- Color options: `primary | neutral | success | warning | danger | info` (same role set as Button).
- Underline: `none | hover | always` (default TBD, likely `hover` or `always` depending on design).
- Optional icon support (prefix/suffix) for consistency with Button (if we over-engineer).
- Focus ring visible on `:focus-visible`.
- Disabled/loading behavior supported (if action mode/button mode is used).

## Props (draft)

```ts
export type LinkProps = {
  children?: Snippet;
  prefix?: Snippet;
  suffix?: Snippet;

  href?: string;
  color?: 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'; // default: 'primary'
  underline?: 'none' | 'hover' | 'always';
  size?: 'sm' | 'md' | 'lg' | 'inherit'; // TBD

  disabled?: boolean;
  loading?: boolean;
  external?: boolean; // optional convenience (target/rel)

  class?: string;
  // ...rest forwarded
};
```

## Notes

- Over-engineer like Button (tokens, variants/states, stories/tests, full prop docs).
- Reuse shared color/typography/focus/motion tokens.
- Keep API Dodo-owned (no Bits UI prop/type leakage).
