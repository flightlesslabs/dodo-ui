<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { ComponentProps } from 'svelte';
  import DodoProvider from './DodoProvider.svelte';
  import Button from '../../Actions/Button/Button.svelte';
  import Icon from '../../Media/Icon/Icon.svelte';

  type DodoProviderStoryProps = ComponentProps<typeof DodoProvider>;

  const description = `
DodoProvider is the root styling/context provider for Dodo UI. It provides theme, density, icon role configuration, and token overrides to descendant components.

Use a local provider to scope a theme/density. Use \`global\` on the app root provider to sync the Dodo theme store and (by default) apply theme/density to \`document.documentElement\`.

\`\`\`ts
import { DodoProvider } from '@flightlesslabs/dodo-ui';
import type { DodoProviderProps, DodoTokenOverrides } from '@flightlesslabs/dodo-ui';
\`\`\`
`;

  const { Story } = defineMeta({
    title: 'Layout/DodoProvider',
    component: DodoProvider,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: { component: description },
        source: {
          language: 'svelte',
          code: `<DodoProvider theme="light">\n  <Button>Action</Button>\n</DodoProvider>`,
        },
      },
    },
    argTypes: {
      // Content
      children: {
        control: false,
        description: 'Content rendered inside the provider scope.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },

      // Theme
      theme: {
        control: { type: 'select' },
        options: ['light', 'dark', 'auto'],
        description:
          'Theme mode (bindable). When omitted, uses defaultTheme / parent / global store as applicable.',
        table: { category: 'Theme', type: { summary: "'light' | 'dark' | 'auto'" } },
      },
      defaultTheme: {
        control: { type: 'select' },
        options: ['light', 'dark', 'auto'],
        description: 'Initial theme mode for uncontrolled usage.',
        table: { category: 'Theme', type: { summary: "'light' | 'dark' | 'auto'" } },
      },
      onThemeChange: {
        control: false,
        description: 'Called when the active theme mode changes.',
        table: { category: 'Theme', type: { summary: '(next: DodoThemeMode) => void' } },
      },
      onResolvedThemeChange: {
        control: false,
        description: 'Called when the resolved theme (`light`/`dark`) changes.',
        table: { category: 'Theme', type: { summary: '(next: DodoResolvedTheme) => void' } },
      },
      applyThemeToRoot: {
        control: { type: 'boolean' },
        description:
          'Apply resolved theme/density to `document.documentElement` (global provider only). Defaults to true for global provider.',
        table: {
          category: 'Theme',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'true (global)' },
        },
      },

      // Layout
      density: {
        control: { type: 'select' },
        options: ['comfortable', 'compact'],
        description: 'Density mode for the scoped UI. Inherits nearest provider when omitted.',
        table: {
          category: 'Layout',
          type: { summary: "'comfortable' | 'compact'" },
          defaultValue: { summary: 'comfortable (inherited)' },
        },
      },

      // Icons
      iconStyle: {
        control: { type: 'select' },
        options: ['line', 'fill', 'duotone', 'bold', 'thin'],
        description: 'Preferred icon style for role-based icons.',
        table: {
          category: 'Icons',
          type: { summary: 'DodoIconStyle' },
          defaultValue: { summary: 'line (inherited)' },
        },
      },
      iconRoles: {
        control: false,
        description: 'Partial icon role overrides merged over parent/default role map.',
        table: { category: 'Icons', type: { summary: 'Partial<Record<string, IconRoleValue>>' } },
      },

      // Styling
      overrides: {
        control: false,
        description:
          'Friendly style/token overrides (colors, radius, font) + raw token escape hatch.',
        table: { category: 'Styling', type: { summary: 'DodoOverrides' } },
      },
      tokens: {
        control: false,
        description: 'Raw CSS variable overrides (`--dodo-ui-*`) scoped to this provider.',
        table: { category: 'Styling', type: { summary: 'DodoTokenOverrides' } },
      },
      class: {
        control: { type: 'text' },
        description: 'Custom class name for the provider wrapper.',
        table: { category: 'Styling', type: { summary: 'string' } },
      },
      style: {
        control: { type: 'text' },
        description: 'Inline style for the provider wrapper.',
        table: { category: 'Styling', type: { summary: 'string' } },
      },

      // Advanced
      global: {
        control: { type: 'boolean' },
        description:
          'Marks this provider as the app/global provider (store sync + root DOM side effects).',
        table: {
          category: 'Advanced',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
    },
    args: {
      theme: 'light',
      density: 'comfortable',
    },
  });
</script>

{#snippet template(args: DodoProviderStoryProps)}
  <DodoProvider {...args}>
    <div
      style="padding: 16px; display:flex; gap:12px; align-items:center; flex-wrap:wrap; background: var(--dodo-ui-color-bg); color: var(--dodo-ui-color-text);"
    >
      <Button>Primary action</Button>
      <Button variant="soft" color="neutral">Secondary</Button>
      <Icon role="search" size="md" color="primary" label="Search" />
      <span style="font: var(--dodo-ui-type-body-md);">Themed content</span>
    </div>
  </DodoProvider>
{/snippet}

<Story name="Playground" args={{ theme: 'light', density: 'comfortable' }} {template} />

<Story name="Dark Scope" asChild>
  <DodoProvider theme="dark">
    <div
      style="padding: 16px; display:flex; gap:12px; align-items:center; flex-wrap:wrap; background: var(--dodo-ui-color-bg); color: var(--dodo-ui-color-text);"
    >
      <Button>Primary</Button>
      <Button variant="surface" color="neutral" border>Surface</Button>
      <span style="font: var(--dodo-ui-type-body-md);">Dark scoped provider</span>
    </div>
  </DodoProvider>
</Story>

<Story name="Compact Density" asChild>
  <DodoProvider theme="light" density="compact">
    <div
      style="padding: 16px; display:flex; gap:12px; align-items:center; flex-wrap:wrap; background: var(--dodo-ui-color-bg); color: var(--dodo-ui-color-text);"
    >
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <span style="font: var(--dodo-ui-type-body-sm);">Compact density</span>
    </div>
  </DodoProvider>
</Story>

<Story name="Token Overrides" asChild>
  <DodoProvider
    theme="light"
    overrides={{ radius: { md: '2px' }, font: { primary: 'Georgia, serif' } }}
    tokens={{ '--dodo-ui-color-primary-solid': '#7c3aed' }}
  >
    <div
      style="padding: 16px; display:flex; gap:12px; align-items:center; flex-wrap:wrap; background: var(--dodo-ui-color-bg); color: var(--dodo-ui-color-text);"
    >
      <Button>Overridden primary</Button>
      <Button variant="soft">Soft</Button>
      <span style="font: var(--dodo-ui-type-body-md);">Custom radius/font/token override</span>
    </div>
  </DodoProvider>
</Story>

<Story
  name="Dark"
  args={{ theme: 'dark', density: 'comfortable' }}
  {template}
  parameters={{
    backgrounds: { default: 'dark' },
    docs: {
      source: {
        code: `<DodoProvider theme="dark">\n  <Button>Primary action</Button>\n</DodoProvider>`,
      },
    },
  }}
/>
