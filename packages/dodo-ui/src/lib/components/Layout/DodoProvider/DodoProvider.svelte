<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { IconRoleMap, IconRoleValue } from '../../../config/icon-roles/icon-roles.js';
  import type {
    DodoDensity,
    DodoIconStyle,
    DodoResolvedTheme,
    DodoThemeMode,
  } from '../../../types/theme.js';
  import type { DodoOverrides } from '../../../utils/dodo-overrides/create-dodo-overrides.js';

  export type DodoTokenOverrides = Partial<Record<`--dodo-ui-${string}`, string | number>>;

  export type DodoBorderTone = 'soft' | 'strong';

  export interface DodoProviderProps {
    /** Content to render inside the provider scope. */
    children?: Snippet;
    /** Mark this provider as the app/global provider (store + root DOM side effects). */
    global?: boolean;
    /** Theme mode (bindable). */
    theme?: DodoThemeMode;
    /** Initial theme mode when uncontrolled. */
    defaultTheme?: DodoThemeMode;
    /** Called when theme mode changes. */
    onThemeChange?: (next: DodoThemeMode) => void;
    /** Called when resolved theme changes. */
    onResolvedThemeChange?: (next: DodoResolvedTheme) => void;
    /** Density mode for the scoped UI. Inherits nearest provider when omitted. */
    density?: DodoDensity;
    /** Border emphasis for components that support borders (e.g. Button). Inherits nearest provider when omitted. */
    borderTone?: DodoBorderTone;
    /** Preferred icon style for role-based icons. Inherits nearest provider when omitted. */
    iconStyle?: DodoIconStyle;
    /** Partial icon role overrides merged over defaults/parent context. */
    iconRoles?: Partial<Record<string, IconRoleValue>>;
    /** Friendly theme/style overrides (colors, radius, font) + raw token escape hatch. */
    overrides?: DodoOverrides;
    /** CSS variable token overrides scoped to this provider (escape hatch). */
    tokens?: DodoTokenOverrides;
    /** Apply resolved theme/density to document root (defaults to true for global provider). */
    applyThemeToRoot?: boolean;
    /** Custom class name for the provider wrapper. */
    class?: string;
    /** Inline style for the provider wrapper. */
    style?: string;
  }
</script>

<script lang="ts">
  import './DodoProvider.scss';
  import { untrack } from 'svelte';
  import { defaultIconRoles } from '../../../config/icon-roles/icon-roles.js';
  import { dodoTheme } from '../../../stores/dodo-theme/dodo-theme.svelte.js';
  import { getDodoContext } from '../../../utils/dodo-context/get-dodo-context.js';
  import { createDodoOverrideTokens } from '../../../utils/dodo-overrides/create-dodo-overrides.js';
  import { setDodoContext } from './helpers/set-dodo-context/set-dodo-context.js';

  let {
    children,
    global: globalProp = false,
    theme = $bindable(undefined),
    defaultTheme,
    onThemeChange,
    onResolvedThemeChange,
    density,
    borderTone,
    iconStyle,
    iconRoles,
    overrides,
    tokens,
    applyThemeToRoot,
    class: className = '',
    style = '',
  }: DodoProviderProps = $props();

  const parentContext = getDodoContext();

  // Explicit global only. A nested "global" provider is treated as local.
  const isGlobal = $derived(globalProp && !parentContext);
  const shouldApplyToRoot = $derived(isGlobal && (applyThemeToRoot ?? true));

  function detectDomTheme(): DodoThemeMode | undefined {
    if (typeof document === 'undefined') return undefined;
    const t = document.documentElement.dataset.theme;
    return t === 'light' || t === 'dark' ? t : undefined;
  }

  let internalTheme = $state<DodoThemeMode>(
    untrack(() => theme ?? defaultTheme ?? parentContext?.theme ?? detectDomTheme() ?? 'auto'),
  );
  let resolvedTheme = $state<DodoResolvedTheme>('light');

  // Seed global store from defaultTheme for uncontrolled global provider.
  let seededGlobalTheme = false;
  $effect(() => {
    if (!isGlobal || theme !== undefined || seededGlobalTheme) return;
    seededGlobalTheme = true;
    if (defaultTheme !== undefined) dodoTheme.setTheme(defaultTheme);
  });

  const activeTheme = $derived.by(() => {
    if (theme !== undefined) return theme;
    if (isGlobal) return dodoTheme.theme;
    return internalTheme;
  });

  // For local rootless providers with no explicit theme/defaultTheme, follow root data-theme
  // (helps Storybook/external theme controllers; explicit theme/defaultTheme still win).
  $effect(() => {
    if (theme !== undefined || defaultTheme !== undefined || parentContext) return;
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const read = () => {
      const t = root.dataset.theme;
      if (t === 'light' || t === 'dark') internalTheme = t;
    };
    read();
    const obs = new MutationObserver(read);
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  });
  const activeDensity = $derived(density ?? parentContext?.density ?? 'normal');
  const activeIconStyle = $derived(iconStyle ?? parentContext?.iconStyle ?? 'line');
  const mergedIconRoles = $derived({
    ...(parentContext?.iconRoles ?? defaultIconRoles),
    ...(iconRoles ?? {}),
  } as IconRoleMap);

  function setTheme(next: DodoThemeMode): void {
    if (theme !== undefined) {
      theme = next;
      return;
    }
    if (isGlobal) {
      dodoTheme.setTheme(next);
      return;
    }
    internalTheme = next;
  }

  $effect(() => {
    if (activeTheme !== 'auto') {
      resolvedTheme = activeTheme;
      return;
    }

    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      resolvedTheme = 'light';
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = (isDark: boolean): void => {
      resolvedTheme = isDark ? 'dark' : 'light';
    };

    apply(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent): void => {
      apply(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => {
      mediaQuery.removeEventListener('change', listener);
    };
  });

  // Global store sync (global provider only).
  $effect(() => {
    if (!isGlobal) return;
    dodoTheme.setTheme(activeTheme);
    dodoTheme.setResolvedTheme(resolvedTheme);
    dodoTheme.setDensity(activeDensity);
    dodoTheme.setIconStyle(activeIconStyle);
  });

  // Root DOM side effects (global provider only).
  $effect(() => {
    if (!shouldApplyToRoot || typeof document === 'undefined') return;
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.dataset.density = activeDensity;
    if (borderTone) root.dataset.dodoUiBorderTone = borderTone;
    else delete root.dataset.dodoUiBorderTone;
    root.style.colorScheme = resolvedTheme;
    return () => {
      if (root.dataset.theme === resolvedTheme) delete root.dataset.theme;
      if (root.dataset.density === activeDensity) delete root.dataset.density;
      if (borderTone && root.dataset.dodoUiBorderTone === borderTone)
        delete root.dataset.dodoUiBorderTone;
      if (root.style.colorScheme === resolvedTheme) root.style.colorScheme = '';
    };
  });

  let lastEmittedTheme: DodoThemeMode | undefined;
  $effect(() => {
    const next = activeTheme;
    if (lastEmittedTheme !== undefined && next !== lastEmittedTheme) {
      onThemeChange?.(next);
    }
    lastEmittedTheme = next;
  });

  let lastEmittedResolvedTheme: DodoResolvedTheme | undefined;
  $effect(() => {
    const next = resolvedTheme;
    if (lastEmittedResolvedTheme !== undefined && next !== lastEmittedResolvedTheme) {
      onResolvedThemeChange?.(next);
    }
    lastEmittedResolvedTheme = next;
  });

  setDodoContext({
    get theme() {
      return activeTheme;
    },
    get resolvedTheme() {
      return resolvedTheme;
    },
    get density() {
      return activeDensity;
    },
    get iconStyle() {
      return activeIconStyle;
    },
    get iconRoles() {
      return mergedIconRoles;
    },
    get isGlobal() {
      return isGlobal;
    },
    setTheme,
  });

  const classes = $derived(['dodo-ui-DodoProvider', className].filter(Boolean).join(' '));

  const overrideStyle = $derived.by(() => {
    const generated = createDodoOverrideTokens(overrides, resolvedTheme);
    const manual = tokens ?? {};
    const merged = { ...generated, ...manual };
    const entries = Object.entries(merged);
    if (entries.length === 0) return '';
    return entries.map(([key, value]) => `${key}: ${value}`).join('; ');
  });

  const mergedStyle = $derived([overrideStyle, style].filter(Boolean).join('; '));
</script>

<div
  class={classes}
  data-theme={resolvedTheme}
  data-density={activeDensity}
  data-dodo-ui-border-tone={borderTone}
  style={mergedStyle || undefined}
>
  {@render children?.()}
</div>
