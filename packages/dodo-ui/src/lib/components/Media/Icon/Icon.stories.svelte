<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { ComponentProps } from 'svelte';
  import Icon from './Icon.svelte';
  import DodoPreview from '../../Layout/DodoPreview/DodoPreview.svelte';

  type IconStoryProps = ComponentProps<typeof Icon>;

  const description = `
Icon renders semantic role-based icons or direct Iconify icons in Dodo UI.

Resolution priority: \`children\` > \`name\` > \`role\`. Role icons use the DodoProvider icon role map and bundled Phosphor data (offline). The \`name\` prop supports Iconify icon names like \`ph:heart\`.

\`\`\`ts
import { Icon } from '@flightlesslabs/dodo-ui';
import type { IconProps, IconRoleName, IconSize, IconColor } from '@flightlesslabs/dodo-ui';
\`\`\`
`;

  const { Story } = defineMeta({
    title: 'Media/Icon',
    component: Icon,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: { component: description },
        source: { language: 'svelte', code: `<Icon role="search" />` },
      },
    },
    argTypes: {
      // Content
      children: {
        control: false,
        description: 'Custom icon content (SVG/snippet). Takes priority over `name` and `role`.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },
      name: {
        control: { type: 'text' },
        description: 'Direct Iconify icon name (e.g. `ph:heart`).',
        table: { category: 'Content', type: { summary: 'string' } },
      },
      role: {
        control: { type: 'text' },
        description:
          'Semantic icon role resolved via provider/default role map (e.g. `add`, `loading`).',
        table: { category: 'Content', type: { summary: 'IconRoleName (string)' } },
      },

      // Appearance
      size: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg', 'inherit'],
        description: 'Visual size token. `inherit` uses current font size.',
        table: {
          category: 'Appearance',
          type: { summary: "'sm' | 'md' | 'lg' | 'inherit'" },
          defaultValue: { summary: 'inherit' },
        },
      },
      color: {
        control: { type: 'select' },
        options: [
          'inherit',
          'current',
          'primary',
          'neutral',
          'success',
          'warning',
          'danger',
          'info',
          'text',
          'muted',
        ],
        description: 'Dodo semantic color token. For custom colors, use CSS/style/class.',
        table: {
          category: 'Appearance',
          type: {
            summary:
              "'inherit' | 'current' | 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'text' | 'muted'",
          },
        },
      },
      spin: {
        control: { type: 'boolean' },
        description: 'Spins the icon (useful for loading indicators).',
        table: {
          category: 'Appearance',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },

      // Accessibility
      label: {
        control: { type: 'text' },
        description: 'Accessible label. If omitted, icon is decorative (`aria-hidden`).',
        table: { category: 'Accessibility', type: { summary: 'string' } },
      },

      // Advanced
      class: {
        control: { type: 'text' },
        description: 'Custom CSS class name.',
        table: { category: 'Advanced', type: { summary: 'string' } },
      },
    },
    args: {
      role: 'search',
      size: 'md',
      color: 'inherit',
      spin: false,
    },
  });
</script>

{#snippet template(args: IconStoryProps)}
  <Icon {...args} />
{/snippet}

{#snippet darkTemplate(args: IconStoryProps)}
  <DodoPreview theme="dark">
    <Icon {...args} />
  </DodoPreview>
{/snippet}

<Story name="Playground" args={{}} {template} />

<Story name="Common Roles">
  <div
    style="display:flex; gap:16px; flex-wrap:wrap; align-items:center; color: var(--dodo-ui-color-text);"
  >
    <Icon role="add" label="Add" />
    <Icon role="close" label="Close" />
    <Icon role="search" label="Search" />
    <Icon role="loading" label="Loading" spin />
    <Icon role="check" label="Check" />
    <Icon role="info" label="Info" />
    <Icon role="warning" label="Warning" />
    <Icon role="danger" label="Danger" />
    <Icon role="chevron-right" label="Next" />
  </div>
</Story>

<Story name="Sizes">
  <div
    style="display:flex; gap:16px; flex-wrap:wrap; align-items:end; color: var(--dodo-ui-color-text);"
  >
    <Icon role="search" size="sm" label="Small" />
    <Icon role="search" size="md" label="Medium" />
    <Icon role="search" size="lg" label="Large" />
    <span style="font-size: 2rem; line-height: 1;"
      ><Icon role="search" size="inherit" label="Inherit" /></span
    >
  </div>
</Story>

<Story name="Semantic Colors">
  <div style="display:flex; gap:16px; flex-wrap:wrap; align-items:center;">
    <Icon role="info" color="primary" size="md" label="Primary" />
    <Icon role="info" color="neutral" size="md" label="Neutral" />
    <Icon role="check" color="success" size="md" label="Success" />
    <Icon role="warning" color="warning" size="md" label="Warning" />
    <Icon role="danger" color="danger" size="md" label="Danger" />
    <Icon role="info" color="info" size="md" label="Info" />
  </div>
</Story>

<Story
  name="Dark"
  args={{ role: 'search', size: 'md', color: 'primary' }}
  template={darkTemplate}
  parameters={{
    backgrounds: { default: 'dark' },
    docs: {
      source: {
        code: `<DodoPreview theme="dark">\n  <Icon role="search" size="md" color="primary" />\n</DodoPreview>`,
      },
    },
  }}
/>
