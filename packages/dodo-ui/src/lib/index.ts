export { cn } from './utils/cn/cn.js';
export type { ClassValue } from './utils/cn/cn.js';

export { default as DodoProvider } from './components/Layout/DodoProvider/DodoProvider.svelte';
export type { DodoProviderProps } from './components/Layout/DodoProvider/DodoProvider.svelte';

export { default as Icon } from './components/Media/Icon/Icon.svelte';
export type { IconProps, IconSize } from './components/Media/Icon/Icon.svelte';

export { dodoTheme } from './stores/dodo-theme/dodo-theme.svelte.js';
export type { DodoThemeStore } from './stores/dodo-theme/dodo-theme.svelte.js';

export { getDodoContext } from './utils/dodo-context/get-dodo-context.js';
export type { DodoContext } from './utils/dodo-context/get-dodo-context.js';

export type {
  DodoDensity,
  DodoIconStyle,
  DodoResolvedTheme,
  DodoThemeMode,
} from './types/theme.js';

export { defaultIconRoles, resolveIconRole } from './config/icon-roles/icon-roles.js';
export type {
  IconRole,
  IconRoleMap,
  IconRoleStyles,
  IconRoleValue,
} from './config/icon-roles/icon-roles.js';
