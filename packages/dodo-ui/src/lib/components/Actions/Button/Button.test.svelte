<script lang="ts">
  import Button from './Button.svelte';
  import type { ButtonProps } from './Button.svelte';

  interface Props extends Omit<ButtonProps, 'children'> {
    label?: string;
  }

  let { label = 'Click me', ...rest }: Props = $props();
</script>

<Button {...rest}>{label}</Button>
