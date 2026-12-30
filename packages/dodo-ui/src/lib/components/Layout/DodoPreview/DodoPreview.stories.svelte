<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { ComponentProps } from 'svelte';
  import DodoPreview from './DodoPreview.svelte';
  import Button from '../../Actions/Button/Button.svelte';

  type DodoPreviewStoryProps = ComponentProps<typeof DodoPreview>;

  const description = `
DodoPreview is a small themed preview frame for docs/examples. It wraps content in a local DodoProvider and applies Dodo background/border styling.

Use it in Storybook/docs to show a component in a specific theme or density without changing the global page theme.

\`\`\`ts
import { DodoPreview } from '@flightlesslabs/dodo-ui';
import type { DodoPreviewProps, DodoPreviewPadding } from '@flightlesslabs/dodo-ui';
\`\`\`
`;

  const { Story } = defineMeta({
    title: 'Layout/DodoPreview',
    component: DodoPreview,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: { component: description },
        source: {
          language: 'svelte',
          code: `<DodoPreview theme="dark" label="Dark">\n  <Button>Action</Button>\n</DodoPreview>`,
        },
      },
    },
    argTypes: {
      // Content
      children: {
        control: false,
        description: 'Preview content.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },
      label: {
        control: { type: 'text' },
        description: 'Optional label shown above preview content.',
        table: { category: 'Content', type: { summary: 'string' } },
      },

      // Appearance
      theme: {
        control: { type: 'select' },
        options: ['light', 'dark', 'auto'],
        description: 'Theme for this preview frame.',
        table: {
          category: 'Appearance',
          type: { summary: "'light' | 'dark' | 'auto'" },
          defaultValue: { summary: 'dark' },
        },
      },
      padding: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg'],
        description: 'Padding size.',
        table: {
          category: 'Appearance',
          type: { summary: "'sm' | 'md' | 'lg'" },
          defaultValue: { summary: 'md' },
        },
      },
      border: {
        control: { type: 'boolean' },
        description: 'Show border.',
        table: {
          category: 'Appearance',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'true' },
        },
      },

      // Layout
      density: {
        control: { type: 'select' },
        options: ['comfortable', 'compact'],
        description: 'Density for this preview frame.',
        table: {
          category: 'Layout',
          type: { summary: "'comfortable' | 'compact'" },
          defaultValue: { summary: 'comfortable' },
        },
      },

      // Icons
      iconStyle: {
        control: { type: 'select' },
        options: ['line', 'fill', 'duotone', 'bold', 'thin'],
        description: 'Icon style for this preview frame.',
        table: { category: 'Icons', type: { summary: 'DodoIconStyle' } },
      },
      iconRoles: {
        control: false,
        description: 'Icon role overrides for this preview frame.',
        table: { category: 'Icons', type: { summary: 'Partial<Record<string, IconRoleValue>>' } },
      },

      // Styling
      overrides: {
        control: false,
        description: 'Dodo style/token overrides for this preview frame.',
        table: { category: 'Styling', type: { summary: 'DodoOverrides' } },
      },
      class: {
        control: { type: 'text' },
        description: 'Custom class name.',
        table: { category: 'Advanced', type: { summary: 'string' } },
      },
    },
    args: {
      theme: 'dark',
      density: 'comfortable',
      padding: 'md',
      border: true,
      label: 'Preview',
    },
  });
</script>

{#snippet template(args: DodoPreviewStoryProps)}
  <DodoPreview {...args}>
    <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
      <Button>Primary</Button>
      <Button variant="soft" color="neutral">Secondary</Button>
    </div>
  </DodoPreview>
{/snippet}

<Story name="Playground" args={{}} {template} />

<Story
  name="Light and Dark"
  parameters={{
    docs: {
      source: {
        code: `<DodoPreview theme="light" label="Light">
  <Button>Primary</Button>
</DodoPreview>

<DodoPreview theme="dark" label="Dark">
  <Button>Primary</Button>
</DodoPreview>`,
      },
    },
  }}
  asChild
>
  <div style="display:grid; gap:16px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
    <DodoPreview theme="light" label="Light">
      <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
        <Button>Primary</Button>
        <Button variant="soft" color="neutral">Secondary</Button>
      </div>
    </DodoPreview>
    <DodoPreview theme="dark" label="Dark">
      <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
        <Button>Primary</Button>
        <Button variant="soft" color="neutral">Secondary</Button>
      </div>
    </DodoPreview>
  </div>
</Story>

<Story
  name="Dark"
  args={{ theme: 'dark', label: 'Dark preview' }}
  {template}
  parameters={{
    backgrounds: { default: 'dark' },
    docs: {
      source: {
        code: `<DodoPreview theme="dark" label="Dark preview">\n  <Button>Primary</Button>\n</DodoPreview>`,
      },
    },
  }}
/>
