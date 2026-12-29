<script lang="ts">
  import Link from './Link.svelte';
  import type { LinkProps } from './Link.svelte';

  interface Props extends Omit<LinkProps, 'children'> {
    label?: string;
  }

  let { label = 'Link', ...rest }: Props = $props();
</script>

<Link {...rest}>{label}</Link>
