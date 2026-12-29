<script lang="ts" module>
  export type { DodoPreviewProps } from './types.js';
</script>

<script lang="ts">
  import DodoProvider from '../DodoProvider/DodoProvider.svelte';
  import { cn } from '../../../utils/cn/cn.js';
  import './DodoPreview.scss';
  import type { DodoPreviewProps } from './types.js';

  let {
    children,
    theme = 'dark',
    density = 'comfortable',
    iconStyle,
    iconRoles,
    overrides,
    label,
    padding = 'md',
    border = true,
    class: className = '',
  }: DodoPreviewProps = $props();
</script>

<DodoProvider {theme} {density} {iconStyle} {iconRoles} {overrides}>
  <div class={cn('dodo-ui-DodoPreview', `padding--${padding}`, border && 'has-border', className)}>
    {#if label}
      <div class="dodo-ui-DodoPreview__label">{label}</div>
    {/if}
    <div class="dodo-ui-DodoPreview__content">
      {@render children?.()}
    </div>
  </div>
</DodoProvider>
