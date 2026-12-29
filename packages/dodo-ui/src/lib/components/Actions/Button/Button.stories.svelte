<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Button from './Button.svelte';
  import Icon from '../../Media/Icon/Icon.svelte';
  import DodoPreview from '../../Layout/DodoPreview/DodoPreview.svelte';

  const { Story } = defineMeta({
    title: 'Actions/Button',
    component: Button,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: {
          component:
            'Button is the primary action component in Dodo UI. It wraps Bits UI Button behavior but exposes a Dodo-owned API. Use it for actions (submit, confirm, open, save) and also as an anchor when `href` is provided. Supports variants, semantic colors, sizes, radius, shadow/highlight, border options, loading, disabled, and prefix/suffix snippets for icons/content.',
        },
        source: {
          language: 'html',
          code: `<Button variant="solid" color="primary">Button</Button>`,
        },
      },
    },
    argTypes: {
      variant: {
        control: 'select',
        options: ['solid', 'soft', 'ghost', 'surface'],
        description: 'Visual style of the button.',
      },
      color: {
        control: 'select',
        options: ['primary', 'neutral', 'success', 'warning', 'danger', 'info'],
        description: 'Semantic color role.',
      },
      size: { control: 'select', options: ['sm', 'md', 'lg'], description: 'Button size.' },
      radius: {
        control: 'select',
        options: ['none', 'sm', 'md', 'lg', 'full'],
        description: 'Corner radius.',
      },
      shadow: {
        control: 'select',
        options: ['none', 'sm', 'md', 'lg'],
        description: 'Shadow/elevation.',
      },
      highlight: {
        control: 'select',
        options: ['none', 'subtle', 'strong'],
        description: 'Top highlight treatment.',
      },
      border: { control: 'boolean', description: 'Show border.' },
      borderTone: { control: 'select', options: ['soft', 'strong'], description: 'Border tone.' },
      borderStyle: {
        control: 'select',
        options: ['solid', 'dashed', 'dotted', 'double'],
        description: 'Border style.',
      },
      borderWidth: {
        control: 'select',
        options: ['thin', 'md', 'thick'],
        description: 'Border width.',
      },
      borderColor: {
        control: 'select',
        options: ['role', 'neutral'],
        description: 'Border color source. `neutral` keeps border gray for colored buttons.',
      },
      loading: { control: 'boolean', description: 'Shows spinner and disables interaction.' },
      fullWidth: {
        control: 'boolean',
        description: 'Makes button stretch to full container width.',
      },
      disabled: { control: 'boolean', description: 'Disables the button.' },
    },
    args: {
      variant: 'solid',
      color: 'primary',
      size: 'md',
      radius: 'md',
      shadow: 'none',
      highlight: 'none',
      border: false,
      borderTone: 'soft',
      borderStyle: 'solid',
      borderWidth: 'thin',
      borderColor: 'role',
      loading: false,
      fullWidth: false,
      disabled: false,
    },
  });
</script>

{#snippet template(args)}
  <Button {...args}>Button</Button>
{/snippet}

{#snippet iconTemplate(args)}
  <Button {...args}>
    {#snippet prefix()}<Icon name="ph:paper-plane-right" />{/snippet}
    Send
  </Button>
{/snippet}

{#snippet darkTemplate(args)}
  <DodoPreview theme="dark">
    <Button {...args}>Button</Button>
  </DodoPreview>
{/snippet}

<Story name="Playground" args={{}} {template} />
<Story
  name="Solid"
  args={{ variant: 'solid', color: 'primary' }}
  {template}
  parameters={{
    docs: { source: { code: `<Button variant="solid" color="primary">Button</Button>` } },
  }}
/>
<Story
  name="Soft"
  args={{ variant: 'soft', color: 'primary' }}
  {template}
  parameters={{
    docs: { source: { code: `<Button variant="soft" color="primary">Button</Button>` } },
  }}
/>
<Story
  name="Ghost"
  args={{ variant: 'ghost', color: 'primary' }}
  {template}
  parameters={{
    docs: { source: { code: `<Button variant="ghost" color="primary">Button</Button>` } },
  }}
/>
<Story
  name="Surface"
  args={{ variant: 'surface', color: 'primary', border: true }}
  {template}
  parameters={{
    docs: { source: { code: `<Button variant="surface" color="primary" border>Button</Button>` } },
  }}
/>
<Story
  name="Soft Neutral Border"
  args={{ variant: 'soft', color: 'primary', border: true, borderColor: 'neutral' }}
  {template}
  parameters={{
    docs: {
      source: {
        code: `<Button variant="soft" color="primary" border borderColor="neutral">Button</Button>`,
      },
    },
  }}
/>
<Story
  name="With Icon"
  args={{ variant: 'soft', color: 'primary' }}
  template={iconTemplate}
  parameters={{
    docs: {
      source: {
        code: `<Button variant="soft" color="primary">\n  {#snippet prefix()}<Icon name="ph:paper-plane-right" />{/snippet}\n  Send\n</Button>`,
      },
    },
  }}
/>
<Story
  name="Danger"
  args={{ variant: 'solid', color: 'danger' }}
  {template}
  parameters={{
    docs: { source: { code: `<Button variant="solid" color="danger">Delete</Button>` } },
  }}
/>
<Story
  name="Success"
  args={{ variant: 'solid', color: 'success' }}
  {template}
  parameters={{
    docs: { source: { code: `<Button variant="solid" color="success">Confirm</Button>` } },
  }}
/>
<Story
  name="Loading"
  args={{ loading: true }}
  {template}
  parameters={{ docs: { source: { code: `<Button loading>Loading</Button>` } } }}
/>
<Story
  name="Disabled"
  args={{ disabled: true }}
  {template}
  parameters={{ docs: { source: { code: `<Button disabled>Button</Button>` } } }}
/>
<Story
  name="Full Width"
  args={{ fullWidth: true }}
  {template}
  parameters={{ docs: { source: { code: `<Button fullWidth>Full width</Button>` } } }}
/>
<Story
  name="As Link"
  args={{ href: 'https://example.com' }}
  {template}
  parameters={{
    docs: { source: { code: `<Button href="https://example.com">Open link</Button>` } },
  }}
/>
<Story
  name="Dark Preview"
  args={{ variant: 'solid', color: 'primary' }}
  template={darkTemplate}
  parameters={{
    docs: {
      source: {
        code: `<DodoPreview theme="dark">\n  <Button variant="solid" color="primary">Button</Button>\n</DodoPreview>`,
      },
    },
  }}
/>
