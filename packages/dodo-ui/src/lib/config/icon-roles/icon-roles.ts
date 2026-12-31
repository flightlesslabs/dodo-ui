import type { DodoIconStyle } from '../../types/theme.js';

/** Icon name for a single style. */
export type IconRoleName = string;

/** Role definition: line required, others optional. */
export interface IconRoleStyles {
  line: IconRoleName;
  solid?: IconRoleName;
  duotone?: IconRoleName;
  color?: IconRoleName;
}

export type IconRoleValue = IconRoleName | IconRoleStyles;

/** Built-in semantic icon roles used by Dodo UI components. */
export const defaultIconRoles = {
  close: { line: 'ph:x-bold', solid: 'ph:x-bold' },
  add: { line: 'ph:plus-bold', solid: 'ph:plus-bold' },
  minus: { line: 'ph:minus-bold', solid: 'ph:minus-bold' },
  check: { line: 'ph:check-bold', solid: 'ph:check-bold' },
  search: { line: 'ph:magnifying-glass-bold', solid: 'ph:magnifying-glass-bold' },
  'chevron-down': { line: 'ph:caret-down', solid: 'ph:caret-down-fill' },
  'chevron-up': { line: 'ph:caret-up', solid: 'ph:caret-up-fill' },
  'chevron-left': { line: 'ph:caret-left', solid: 'ph:caret-left-fill' },
  'chevron-right': { line: 'ph:caret-right', solid: 'ph:caret-right-fill' },
  info: { line: 'ph:info', solid: 'ph:info-fill' },
  success: { line: 'ph:check-circle', solid: 'ph:check-circle-fill' },
  warning: { line: 'ph:warning', solid: 'ph:warning-fill' },
  danger: { line: 'ph:warning-circle', solid: 'ph:warning-circle-fill' },
  calendar: { line: 'ph:calendar-blank', solid: 'ph:calendar-blank-fill' },
  clock: { line: 'ph:clock', solid: 'ph:clock-fill' },
  clear: { line: 'ph:x-circle', solid: 'ph:x-circle-fill' },
  spinner: { line: 'ph:spinner-gap-bold', solid: 'ph:spinner-gap-bold' },
} as const satisfies Record<string, IconRoleValue>;

export type IconRole = keyof typeof defaultIconRoles;

export type IconRoleMap = Record<IconRole, IconRoleValue> &
  Record<string, IconRoleValue | undefined>;

/**
 * Resolve an icon role to an Iconify icon name.
 *
 * Resolution: requested style -> line -> first available value.
 */
export function resolveIconRole(
  role: string,
  roles: Record<string, IconRoleValue | undefined>,
  style: DodoIconStyle,
): string | undefined {
  const value = roles[role];
  if (!value) return undefined;
  if (typeof value === 'string') return value;

  return value[style] ?? value.line ?? value.solid ?? value.duotone ?? value.color;
}
