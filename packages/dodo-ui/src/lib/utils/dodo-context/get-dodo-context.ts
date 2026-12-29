import { getContext } from 'svelte';
import type { IconRoleMap } from '../../config/icon-roles/icon-roles.js';
import type {
  DodoDensity,
  DodoIconStyle,
  DodoResolvedTheme,
  DodoThemeMode,
} from '../../types/theme.js';

export interface DodoContext {
  readonly theme: DodoThemeMode;
  readonly resolvedTheme: DodoResolvedTheme;
  readonly density: DodoDensity;
  readonly iconStyle: DodoIconStyle;
  readonly iconRoles: IconRoleMap;
  readonly isGlobal: boolean;
  /** Set theme mode on the nearest provider scope. */
  setTheme: (next: DodoThemeMode) => void;
}

export const DODO_CONTEXT_KEY = Symbol('dodo-ui.context');

/** Read Dodo UI context. Returns undefined when no provider is present. */
export function getDodoContext(): DodoContext | undefined {
  return getContext<DodoContext | undefined>(DODO_CONTEXT_KEY);
}
