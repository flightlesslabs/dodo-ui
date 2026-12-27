# DodoProvider (spec draft)

Status: **planned (first component)**

Category: `Layout`

## Purpose

Multi-purpose provider for Dodo UI. Works as **global root provider** and as **local nested scope**.

## Confirmed decisions

- **Name**: `DodoProvider`.
- **Theme modes**: `'light' | 'dark' | 'auto'` only.
- **Default theme**: `'auto'` (recommended/accepted).
- **Theme API**: controlled `theme` + `defaultTheme` supported.
- **Density**: `'comfortable' | 'compact'`, default `'comfortable'`.
- **Nesting**: nearest provider wins for context. Local provider does not overwrite global store.
- **Global store**: rune-based global store, usable in `.svelte.ts`; small explicit API (state + actions). Root provider syncs global store only.
- **Dark mode mechanism**: `data-theme="light" | "dark"` on provider wrapper + `color-scheme`.
- **Icon roles**: accepts partial `iconRoles` override/merge over defaults.
- **Icon style**: `iconStyle` prop; `line` required + fallback for role resolution.
- **Customization v1**: CSS-var escape hatch / token overrides (details TBD), no Vite plugin now.

## Responsibilities

- Provide scoped context for components (theme, resolvedTheme, density, icon roles, iconStyle, config).
- Apply theme/density via CSS variables/classes on a wrapper element (DOM scope).
- Sync root/global provider state to global store.
- Be SSR-safe.

## API (draft)

```ts
export type DodoProviderProps = {
  children?: Snippet;

  // theme
  theme?: 'light' | 'dark' | 'auto';
  defaultTheme?: 'light' | 'dark' | 'auto'; // default: 'auto'

  // density
  density?: 'comfortable' | 'compact'; // default: 'comfortable'

  // icons
  iconRoles?: Partial<IconRoleMap>;
  iconStyle?: IconStyle; // default TBD (likely 'line')

  class?: string;
  // token override escape hatch TBD
};
```

## Global store (draft)

```ts
export const dodoTheme = {
  get theme(): 'light' | 'dark' | 'auto',
  get resolvedTheme(): 'light' | 'dark',
  get density(): 'comfortable' | 'compact',
  setTheme(next: 'light' | 'dark' | 'auto'): void,
  setDensity(next: 'comfortable' | 'compact'): void,
};
```

(Exact name/API TBD, but keep small explicit actions; no ad-hoc mutation.)

## Open items

- [x] Name: `DodoProvider`.
- [x] Category: `Layout`.
- [x] Global store name: `dodoTheme`.
- [x] Default theme: `'auto'`.
- [x] Default `iconStyle`: `'line'`.
- [x] Wrapper: `div` with `display: contents` by default.
- [ ] Final controlled/bindable pattern details for Svelte 5.
- [ ] Token override prop shape.
- [ ] Portal/overlay strategy for future Modal/Toast (store/context + portal root theme scope).
- [ ] Exact shared file placement (`stores/`, config) following hashira rules.
