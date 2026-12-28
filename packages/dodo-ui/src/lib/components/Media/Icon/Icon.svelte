<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  export type IconSize = 'sm' | 'md' | 'lg' | 'inherit';

  export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Direct Iconify icon name (e.g. "ph:plus"). */
    name?: string;
    /** Semantic icon role resolved via role map. */
    role?: string;
    /** Custom icon content (SVG/component). Takes priority over name/role. */
    children?: Snippet;
    /** Visual size token. */
    size?: IconSize;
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
  import { getDodoContext } from '../../../utils/dodo-context/get-dodo-context.js';
  import { defaultIconRoles, resolveIconRole } from '../../../config/icon-roles/icon-roles.js';

  let {
    name,
    role,
    children,
    size = 'inherit',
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
    return resolveIconRole(role, defaultIconRoles, style);
  });

  const classes = $derived(
    ['dodo-ui-Icon', `size--${size}`, spin && 'spin', className].filter(Boolean).join(' '),
  );
</script>

<span
  class={classes}
  aria-hidden={label ? undefined : true}
  aria-label={label}
  role={label ? 'img' : undefined}
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else if resolvedName}
    <IconifyIcon icon={resolvedName} width="1em" height="1em" />
  {/if}
</span>
