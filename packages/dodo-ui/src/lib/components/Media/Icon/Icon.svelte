<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { IconRole } from '../../../config/icon-roles/icon-roles.js';

  export type IconSize = 'sm' | 'md' | 'lg' | 'inherit';
  export type IconRoleName = IconRole | (string & {});
  export type IconColor =
    | 'inherit'
    | 'current'
    | 'primary'
    | 'secondary'
    | 'neutral'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info'
    | 'text'
    | 'muted';

  export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'color'> {
    /** Direct Iconify icon name (e.g. "ph:plus"). */
    name?: string;
    /** Semantic icon role resolved via role map. */
    role?: IconRoleName;
    /** Custom icon content (SVG/component). Takes priority over name/role. */
    children?: Snippet;
    /** Visual size token. */
    size?: IconSize;
    /** Icon color token (Dodo semantic colors). For custom colors, use CSS/style/class. */
    color?: IconColor;
    /** Accessible label. If omitted, icon is decorative. */
    label?: string;
    /** Spins the icon (useful for loading). */
    spin?: boolean;
    /** Custom class name. */
    class?: string;
  }
</script>

<script lang="ts">
  import IconifyIcon from '@iconify/svelte';
  import './Icon.scss';
  import { getBundledPhIcon } from '../../../config/icon-data/ph.js';
  import { getDodoContext } from '../../../utils/dodo-context/get-dodo-context.js';
  import { defaultIconRoles, resolveIconRole } from '../../../config/icon-roles/icon-roles.js';

  let {
    name,
    role,
    children,
    size = 'inherit',
    color,
    label,
    spin = false,
    class: className = '',
    ...restProps
  }: IconProps = $props();

  const context = getDodoContext();

  const resolvedName = $derived.by(() => {
    if (name) return name;
    if (!role) return undefined;
    const style = context?.iconStyle ?? 'line';
    const roles = context?.iconRoles ?? defaultIconRoles;
    return resolveIconRole(role, roles, style);
  });

  // Role-resolved icons prefer bundled local data (offline). Public `name` keeps Iconify string lookup.
  const resolvedIconData = $derived.by(() => {
    if (name || !role || !resolvedName) return undefined;
    return getBundledPhIcon(resolvedName);
  });

  const colorMap: Record<string, string> = {
    primary: 'var(--dodo-ui-color-primary-solid)',
    secondary: 'var(--dodo-ui-color-secondary-solid)',
    neutral: 'var(--dodo-ui-color-neutral-solid)',
    success: 'var(--dodo-ui-color-success-solid)',
    warning: 'var(--dodo-ui-color-warning-solid)',
    danger: 'var(--dodo-ui-color-danger-solid)',
    info: 'var(--dodo-ui-color-info-solid)',
    text: 'var(--dodo-ui-color-text)',
    muted: 'var(--dodo-ui-color-text-muted)',
    inherit: 'inherit',
    current: 'currentColor',
  };

  const resolvedColor = $derived.by(() => {
    if (!color) return undefined;
    return colorMap[color];
  });

  const classes = $derived(
    ['dodo-ui-Icon', `size--${size}`, spin && 'spin', className].filter(Boolean).join(' '),
  );
</script>

<span
  class={classes}
  style:color={resolvedColor}
  aria-hidden={label ? undefined : true}
  aria-label={label}
  role={label ? 'img' : undefined}
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else if resolvedIconData}
    <IconifyIcon icon={resolvedIconData} width="1em" height="1em" />
  {:else if resolvedName}
    <IconifyIcon icon={resolvedName} width="1em" height="1em" />
  {/if}
</span>
