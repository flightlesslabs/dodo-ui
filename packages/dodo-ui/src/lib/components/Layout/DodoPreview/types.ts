import type { Snippet } from 'svelte';
import type { DodoDensity, DodoIconStyle, DodoThemeMode } from '../../../types/theme.js';
import type { DodoOverrides } from '../../../utils/dodo-overrides/create-dodo-overrides.js';
import type { IconRoleValue } from '../../../config/icon-roles/icon-roles.js';

export type DodoPreviewPadding = 'sm' | 'md' | 'lg';

export interface DodoPreviewProps {
  /** Preview content. */
  children?: Snippet;
  /** Theme for this preview frame. */
  theme?: DodoThemeMode;
  /** Density for this preview frame. */
  density?: DodoDensity;
  /** Icon style for this preview frame. */
  iconStyle?: DodoIconStyle;
  /** Icon role overrides for this preview frame. */
  iconRoles?: Partial<Record<string, IconRoleValue>>;
  /** Dodo style/token overrides for this preview frame. */
  overrides?: DodoOverrides;
  /** Optional label shown above preview content. */
  label?: string;
  /** Padding size. */
  padding?: DodoPreviewPadding;
  /** Show border. */
  border?: boolean;
  /** Custom class name. */
  class?: string;
}
