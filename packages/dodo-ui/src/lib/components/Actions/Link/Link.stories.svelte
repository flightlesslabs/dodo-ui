<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { ComponentProps } from 'svelte';
  import Link from './Link.svelte';
  import StoryRow from '../../_internal/StoryRow.svelte';

  type LinkStoryProps = ComponentProps<typeof Link>;

  const description = `
Link is an anchor-first component in Dodo UI. It uses Bits UI Button behavior internally but exposes a Dodo-owned API.

When \`href\` is provided it renders as an anchor. Without \`href\` it can act as a button-style action while keeping link styling.

\`\`\`ts
import { Link } from '@flightlesslabs/dodo-ui';
import type { LinkProps, LinkColor, LinkUnderline, LinkSize } from '@flightlesslabs/dodo-ui';
\`\`\`
`;

  const { Story } = defineMeta({
    title: 'Actions/Link',
    component: Link,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: { component: description },
        source: {
          language: 'svelte',
          code: `<Link href="https://example.com">Link</Link>`,
        },
      },
    },
    argTypes: {
      // Content
      children: {
        control: false,
        description: 'Link label/content.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },
      prefix: {
        control: false,
        description: 'Content rendered before the label.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },
      suffix: {
        control: false,
        description: 'Content rendered after the label.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },

      // Appearance
      color: {
        control: { type: 'select' },
        options: ['primary', 'neutral', 'success', 'warning', 'danger', 'info'],
        description: 'Semantic link color.',
        table: {
          category: 'Appearance',
          type: { summary: "'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'" },
          defaultValue: { summary: 'primary' },
        },
      },
      underline: {
        control: { type: 'select' },
        options: ['none', 'hover', 'always'],
        description: 'Underline behavior.',
        table: {
          category: 'Appearance',
          type: { summary: "'none' | 'hover' | 'always'" },
          defaultValue: { summary: 'hover' },
        },
      },
      size: {
        control: { type: 'select' },
        options: ['inherit', 'sm', 'md', 'lg'],
        description: 'Text size. `inherit` matches surrounding text.',
        table: {
          category: 'Appearance',
          type: { summary: "'inherit' | 'sm' | 'md' | 'lg'" },
          defaultValue: { summary: 'inherit' },
        },
      },

      // State
      loading: {
        control: { type: 'boolean' },
        description: 'Shows loading spinner and blocks interaction.',
        table: {
          category: 'State',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
      disabled: {
        control: { type: 'boolean' },
        description: 'Disables the link/action (works in anchor and button modes).',
        table: {
          category: 'State',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },

      // Behavior
      href: {
        control: { type: 'text' },
        description: 'When provided, renders as an anchor.',
        table: { category: 'Behavior', type: { summary: 'string' } },
      },
      external: {
        control: { type: 'boolean' },
        description: 'Opens external links in a new tab and adds safe rel defaults.',
        table: {
          category: 'Behavior',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
      type: {
        control: { type: 'select' },
        options: ['button', 'submit', 'reset'],
        description: 'Native button type (button mode only).',
        table: {
          category: 'Behavior',
          type: { summary: "'button' | 'submit' | 'reset'" },
          defaultValue: { summary: 'button' },
        },
      },

      // Advanced
      class: {
        control: { type: 'text' },
        description: 'Custom CSS class name.',
        table: { category: 'Advanced', type: { summary: 'string' } },
      },
      ref: {
        control: false,
        description: 'Bindable element reference.',
        table: { category: 'Advanced', type: { summary: 'HTMLElement | null' } },
      },
    },
    args: {
      color: 'primary',
      underline: 'hover',
      size: 'inherit',
      external: false,
      loading: false,
      disabled: false,
      href: 'https://example.com',
    },
  });
</script>

{#snippet template(args: LinkStoryProps)}
  <Link {...args}>Link</Link>
{/snippet}


<Story name="Playground" args={{}} {template} />

<Story
  name="Underline Styles"
  parameters={{
    docs: {
      source: {
        code: `<Link href="https://example.com" underline="hover">Hover underline</Link>
<Link href="https://example.com" underline="always">Always underline</Link>
<Link href="https://example.com" underline="none">No underline</Link>`,
      },
    },
  }}
  asChild
>
  <StoryRow gap={16}>
    <Link href="https://example.com" underline="hover">Hover underline</Link>
    <Link href="https://example.com" underline="always">Always underline</Link>
    <Link href="https://example.com" underline="none">No underline</Link>
  </StoryRow>
</Story>

<Story name="Semantic Colors"
  parameters={{
    docs: {
      source: {
        code: `<Link href="https://example.com" color="primary">Primary</Link>
<Link href="https://example.com" color="neutral">Neutral</Link>
<Link href="https://example.com" color="success">Success</Link>
<Link href="https://example.com" color="warning">Warning</Link>
<Link href="https://example.com" color="danger">Danger</Link>
<Link href="https://example.com" color="info">Info</Link>`,
      },
    },
  }}
  asChild>
  <StoryRow gap={16}>
    <Link href="https://example.com" color="primary">Primary</Link>
    <Link href="https://example.com" color="neutral">Neutral</Link>
    <Link href="https://example.com" color="success">Success</Link>
    <Link href="https://example.com" color="warning">Warning</Link>
    <Link href="https://example.com" color="danger">Danger</Link>
    <Link href="https://example.com" color="info">Info</Link>
  </StoryRow>
</Story>

<Story name="States"
  parameters={{
    docs: {
      source: {
        code: `<Link href="https://example.com" loading>Loading</Link>
<Link href="https://example.com" disabled>Disabled</Link>
<Link disabled>Disabled action</Link>`,
      },
    },
  }}
  asChild>
  <StoryRow gap={16}>
    <Link href="https://example.com" loading>Loading</Link>
    <Link href="https://example.com" disabled>Disabled</Link>
    <Link disabled>Disabled action</Link>
  </StoryRow>
</Story>

