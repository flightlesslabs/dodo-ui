<script lang="ts">
  import Button from './Button.svelte';
</script>

<Button>
  {#snippet prefix()}<span data-testid="prefix">P</span>{/snippet}
  Label
  {#snippet suffix()}<span data-testid="suffix">S</span>{/snippet}
</Button>
