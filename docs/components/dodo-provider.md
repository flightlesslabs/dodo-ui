> **Internal spec (dev notes).** Not user-facing docs. Source of truth for public API = code/types + Storybook stories + `docs/ai/component-manifest.json` (and generated `packages/dodo-ui/public/llms.txt`).

# DodoProvider (spec)

Status: **implemented (v1, polishing)**

Category: `Layout`

## Purpose

Multi-purpose provider for Dodo UI. Works as **global root provider** and as **local nested scope**.

## Confirmed behavior

- **Name**: `DodoProvider`.
- **Theme modes**: `'light' | 'dark' | 'auto'` (default `'auto'`).
- **Theme API**: bindable `theme`, optional `defaultTheme`, `onThemeChange`, `onResolvedThemeChange`.
- **Density**: `'compact' | 'normal' | 'comfortable'` (default `'normal'`, inheritable).
- **Border tone**: `'soft' | 'strong'` (optional; inheritable via DOM scope attribute). Controls border emphasis for components that support borders (e.g. Button).
- **Nesting**: nearest provider wins. Local provider inherits missing values from parent. Nested `global` is treated as local.
- **Global store**: root/global provider syncs `dodoTheme` store (small explicit actions).
- **Dark mode mechanism**: `data-theme` + `data-density` on provider wrapper (+ root `<html>` when global/root applies). `color-scheme` synced for global root.
- **Icon roles**: accepts partial `iconRoles` override/merge over defaults/parent.
- **Icon style**: `iconStyle` prop; default `'line'`.
- **Customization**: `overrides` (friendly) + `tokens` (raw `--dodo-ui-*` escape hatch).

## API (current)

```ts
export type DodoBorderTone = 'soft' | 'strong';

export type DodoProviderProps = {
  children?: Snippet;
  global?: boolean;
  theme?: 'light' | 'dark' | 'auto';
  defaultTheme?: 'light' | 'dark' | 'auto';
  onThemeChange?: (next: DodoThemeMode) => void;
  onResolvedThemeChange?: (next: DodoResolvedTheme) => void;
  density?: 'compact' | 'normal' | 'comfortable';
  borderTone?: DodoBorderTone; // inherited when omitted
  iconStyle?: IconStyle;
  iconRoles?: Partial<IconRoleMap>;
  overrides?: DodoOverrides;
  tokens?: Partial<Record<`--dodo-ui-${string}`, string | number>>;
  applyThemeToRoot?: boolean; // default true for global
  class?: string;
  style?: string;
};
```

## Notes

- `borderTone` is applied as `data-dodo-ui-border-tone` on the provider scope (and root when global applies). Absence means soft/default.
- Prefer `overrides` for common customization; use `tokens` for low-level escape hatches.

## Open items

- [ ] Portal/overlay strategy for future Modal/Toast (store/context + portal root theme scope).
- [ ] Final controlled/bindable pattern details for Svelte 5 (current pattern works; revisit if API changes).
