<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    gap?: number | string;
    align?: string;
    justify?: string;
    wrap?: boolean;
    padding?: string;
    color?: string;
    style?: string;
    children?: Snippet;
  }

  let {
    gap = 12,
    align = 'center',
    justify = 'flex-start',
    wrap = true,
    padding = '0',
    color = '',
    style = '',
    children,
  }: Props = $props();

  const gapValue = $derived(typeof gap === 'number' ? `${gap}px` : gap);
</script>

<div
  style={`display:flex;gap:${gapValue};align-items:${align};justify-content:${justify};flex-wrap:${wrap ? 'wrap' : 'nowrap'};padding:${padding};background:transparent;${color ? `color:${color};` : ''}${style}`}
>
  {@render children?.()}
</div>
