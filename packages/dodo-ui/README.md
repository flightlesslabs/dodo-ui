# @flightlesslabs/dodo-ui

Dodo UI v2 — a Svelte 5 component library (token-driven, Bits UI wrapped internally).

## Install

```bash
pnpm add @flightlesslabs/dodo-ui
```

## Setup (SvelteKit)

```svelte
<script>
  import { DodoProvider } from '@flightlesslabs/dodo-ui';
  let { children } = $props();
</script>

<DodoProvider global theme="light">
  {@render children()}
</DodoProvider>
```

## Usage

```svelte
<script>
  import { Button, Icon } from '@flightlesslabs/dodo-ui';
</script>

<Button variant="solid" color="primary">Save</Button>
<Button variant="soft" border borderColor="neutral">
  {#snippet prefix()}<Icon name="ph:paper-plane-right" />{/snippet}
  Send
</Button>
```

## Docs

- Storybook docs (when published): component playground + AI/Usage page
- Local dev: `pnpm dev` in `dodo-ui-v2/`
