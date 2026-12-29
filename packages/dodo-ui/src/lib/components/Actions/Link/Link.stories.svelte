<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Link from './Link.svelte';
  import DodoPreview from '../../Layout/DodoPreview/DodoPreview.svelte';

  const { Story } = defineMeta({
    title: 'Actions/Link',
    component: Link,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: {
          component:
            'Link is an anchor-first component in Dodo UI. It uses Bits UI Button behavior internally but exposes a Dodo-owned API. When `href` is provided it renders as a link; without `href` it can act as a button-style action while keeping link styling. Supports semantic colors, underline styles, sizes, and prefix/suffix snippets.',
        },
        source: {
          language: 'html',
          code: `<Link href="https://example.com">Link</Link>`,
        },
      },
    },
    argTypes: {
      color: {
        control: 'select',
        options: ['primary', 'neutral', 'success', 'warning', 'danger', 'info'],
        description: 'Semantic link color.',
      },
      underline: {
        control: 'select',
        options: ['none', 'hover', 'always'],
        description: 'Underline behavior.',
      },
      size: {
        control: 'select',
        options: ['inherit', 'sm', 'md', 'lg'],
        description: 'Text size.',
      },
      external: {
        control: 'boolean',
        description: 'Opens external link in a new tab with safe rel.',
      },
      loading: { control: 'boolean', description: 'Shows spinner and disables interaction.' },
      disabled: { control: 'boolean', description: 'Disables the link/action.' },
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

{#snippet template(args)}
  <Link {...args}>Link</Link>
{/snippet}

{#snippet darkTemplate(args)}
  <DodoPreview theme="dark">
    <Link {...args}>Link</Link>
  </DodoPreview>
{/snippet}

<Story name="Playground" args={{}} {template} />
<Story
  name="Always Underline"
  args={{ underline: 'always' }}
  {template}
  parameters={{
    docs: { source: { code: `<Link href="https://example.com" underline="always">Link</Link>` } },
  }}
/>
<Story
  name="No Underline"
  args={{ underline: 'none' }}
  {template}
  parameters={{
    docs: { source: { code: `<Link href="https://example.com" underline="none">Link</Link>` } },
  }}
/>
<Story
  name="Neutral"
  args={{ color: 'neutral' }}
  {template}
  parameters={{
    docs: { source: { code: `<Link href="https://example.com" color="neutral">Link</Link>` } },
  }}
/>
<Story
  name="Danger"
  args={{ color: 'danger' }}
  {template}
  parameters={{
    docs: { source: { code: `<Link href="https://example.com" color="danger">Link</Link>` } },
  }}
/>
<Story
  name="Dark Preview"
  args={{ color: 'primary', underline: 'always' }}
  template={darkTemplate}
  parameters={{
    backgrounds: { default: 'dark' },
    docs: {
      source: {
        code: `<DodoPreview theme="dark">\n  <Link href="https://example.com" underline="always">Link</Link>\n</DodoPreview>`,
      },
    },
  }}
/>
