<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { DodoDensity, DodoIconStyle, DodoThemeMode } from '../../../types/theme.js';

  export interface DodoProviderProps {
    /** Content to render inside the provider scope. */
    children?: Snippet;
    /** Controlled theme mode. */
    theme?: DodoThemeMode;
    /** Initial theme mode when uncontrolled. */
    defaultTheme?: DodoThemeMode;
    /** Density mode for the scoped UI. */
    density?: DodoDensity;
    /** Preferred icon style for role-based icons. */
    iconStyle?: DodoIconStyle;
    /** Custom class name for the provider wrapper. */
    class?: string;
  }
</script>

<script lang="ts">
  import './DodoProvider.scss';
  import { untrack } from 'svelte';
  import { dodoTheme } from '../../../stores/dodo-theme/dodo-theme.svelte.js';
  import { getDodoContext } from '../../../utils/dodo-context/get-dodo-context.js';
  import { setDodoContext } from './helpers/set-dodo-context/set-dodo-context.js';

  let {
    children,
    theme,
    defaultTheme = 'auto',
    density = 'comfortable',
    iconStyle = 'line',
    class: className = '',
  }: DodoProviderProps = $props();

  const parentContext = getDodoContext();
  const isRoot = !parentContext;

  let internalTheme = $state<DodoThemeMode>(untrack(() => defaultTheme));
  let resolvedTheme = $state<'light' | 'dark'>('light');

  const activeTheme = $derived(theme ?? internalTheme);
  const activeDensity = $derived(density);
  const activeIconStyle = $derived(iconStyle);

  $effect(() => {
    if (activeTheme !== 'auto') {
      resolvedTheme = activeTheme;
      return;
    }

    if (typeof window === 'undefined') {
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

  $effect(() => {
    if (!isRoot) return;
    dodoTheme.setTheme(activeTheme);
    dodoTheme.setResolvedTheme(resolvedTheme);
    dodoTheme.setDensity(activeDensity);
    dodoTheme.setIconStyle(activeIconStyle);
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
  });

  const classes = $derived(['dodo-ui-DodoProvider', className].filter(Boolean).join(' '));
</script>

<div class={classes} data-theme={resolvedTheme} data-density={activeDensity}>
  {@render children?.()}
</div>
