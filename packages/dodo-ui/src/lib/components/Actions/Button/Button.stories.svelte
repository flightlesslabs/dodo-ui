<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { ComponentProps } from 'svelte';
  import Button from './Button.svelte';
  import Icon from '../../Media/Icon/Icon.svelte';
  import StoryRow from '../../_internal/StoryRow.svelte';
  import DodoProvider from '../../Layout/DodoProvider/DodoProvider.svelte';

  type ButtonStoryProps = ComponentProps<typeof Button>;

  const description = `
Primary action component for Dodo UI. Wraps Bits UI behavior internally but exposes a Dodo-owned API.

## When to use
- Trigger an action (save, submit, confirm, open dialog)
- Navigate when \`href\` is provided (renders as an anchor)

## Import
\`\`\`ts
import { Button } from '@flightlesslabs/dodo-ui';
import type { ButtonProps, ButtonVariant, ButtonColor, ButtonSize } from '@flightlesslabs/dodo-ui';
\`\`\`

## Basic usage
\`\`\`html
<Button color="primary">Save</Button>
<Button variant="soft" color="neutral">Cancel</Button>
<Button href="/docs">Docs</Button>
\`\`\`

## Behavior / accessibility
- Renders a button by default; renders an anchor when \`href\` is set.
- \`loading\` shows a spinner, keeps the label visible, sets \`aria-busy\`, and blocks interaction.
- Disabled/loading anchors are rendered non-navigable and clicks are blocked.
- Native button/anchor attributes pass through (\`id\`, \`aria-*\`, \`data-*\`, \`form\`, \`target\`, \`rel\`, etc.).
- For custom loading announcements, pass \`aria-label\` (e.g. \`aria-label="Saving…"\`).

## Theming
- Uses Dodo tokens (\`--dodo-ui-*\`).
- Border emphasis is controlled globally via \`DodoProvider borderTone\` and \`--dodo-ui-control-border-width\`.

## Related
- [Link](?path=/docs/components-actions-link--docs)
- [DodoProvider](?path=/docs/components-layout-dodoprovider--docs)
- [Icon](?path=/docs/components-media-icon--docs)
`;

  const { Story } = defineMeta({
    title: 'Actions/Button',
    component: Button,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: { component: description },
        source: {
          language: 'svelte',
          code: `<Button variant="solid" color="primary">Button</Button>`,
        },
      },
    },
    argTypes: {
      // Content
      children: {
        control: false,
        description: 'Button label/content.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },
      prefix: {
        control: false,
        description: 'Content rendered before the label (icon/content).',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },
      suffix: {
        control: false,
        description: 'Content rendered after the label (icon/content).',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },

      // Appearance
      variant: {
        control: { type: 'select' },
        options: ['solid', 'soft', 'ghost', 'surface'],
        description: 'Visual style of the button.',
        table: {
          category: 'Appearance',
          type: { summary: "'solid' | 'soft' | 'ghost' | 'surface'" },
          defaultValue: { summary: 'solid' },
        },
      },
      color: {
        control: { type: 'select' },
        options: ['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'],
        description: 'Semantic color role.',
        table: {
          category: 'Appearance',
          type: {
            summary:
              "'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'",
          },
          defaultValue: { summary: 'primary' },
        },
      },
      size: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg'],
        description: 'Button size.',
        table: {
          category: 'Appearance',
          type: { summary: "'sm' | 'md' | 'lg'" },
          defaultValue: { summary: 'md' },
        },
      },
      radius: {
        control: { type: 'select' },
        options: ['none', 'sm', 'md', 'lg', 'full'],
        description: 'Corner radius override. When omitted, radius follows button size.',
        table: {
          category: 'Appearance',
          type: { summary: "'none' | 'sm' | 'md' | 'lg' | 'full'" },
          defaultValue: { summary: 'follows size' },
        },
      },
      cornerShape: {
        control: { type: 'select' },
        options: [undefined, 'round', 'squircle'],
        description:
          'Corner shape. `squircle` is a progressive enhancement (falls back to round when unsupported).',
        table: {
          category: 'Appearance',
          type: { summary: "'round' | 'squircle'" },
          defaultValue: { summary: 'round (token)' },
        },
      },
      shadow: {
        control: { type: 'select' },
        options: ['none', 'sm', 'md', 'lg'],
        description: 'Outer shadow elevation.',
        table: {
          category: 'Appearance',
          type: { summary: "'none' | 'sm' | 'md' | 'lg'" },
          defaultValue: { summary: 'none' },
        },
      },
      highlight: {
        control: { type: 'select' },
        options: ['none', 'subtle', 'strong'],
        description: 'Inner highlight/reflection intensity.',
        table: {
          category: 'Appearance',
          type: { summary: "'none' | 'subtle' | 'strong'" },
          defaultValue: { summary: 'none' },
        },
      },

      // Border
      border: {
        control: { type: 'select' },
        options: [false, true, 'solid', 'dashed'],
        description:
          'Border. `true`/`"solid"` enables a solid border; `"dashed"` enables a dashed border.',
        table: {
          category: 'Border',
          type: { summary: "boolean | 'solid' | 'dashed'" },
          defaultValue: { summary: 'false' },
        },
      },
      borderColor: {
        control: { type: 'select' },
        options: ['role', 'neutral'],
        description:
          'Border color source. `neutral` keeps the border gray regardless of color role.',
        table: {
          category: 'Border',
          type: { summary: "'role' | 'neutral'" },
          defaultValue: { summary: 'role' },
        },
      },

      // State
      loading: {
        control: { type: 'boolean' },
        description: 'Shows spinner, keeps label, and blocks interaction.',
        table: {
          category: 'State',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
      disabled: {
        control: { type: 'boolean' },
        description: 'Disables the button.',
        table: {
          category: 'State',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
      fullWidth: {
        control: { type: 'boolean' },
        description: 'Stretches the button to full container width.',
        table: {
          category: 'State',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },

      // Behavior
      href: {
        control: { type: 'text' },
        description: 'When provided, renders the button as an anchor.',
        table: { category: 'Behavior', type: { summary: 'string' } },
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
      style: {
        control: { type: 'text' },
        description: 'Inline styles (merged with internal corner-shape style when set).',
        table: { category: 'Advanced', type: { summary: 'string' } },
      },
      ref: {
        control: false,
        description: 'Bindable element reference (HTMLButtonElement/HTMLAnchorElement).',
        table: { category: 'Advanced', type: { summary: 'HTMLElement | null' } },
      },
    },
    args: {
      variant: 'solid',
      color: 'primary',
      size: 'md',
      shadow: 'none',
      highlight: 'none',
      border: false,
      borderColor: 'role',
      loading: false,
      disabled: false,
      fullWidth: false,
      type: 'button',
    },
  });
</script>

{#snippet template(args: ButtonStoryProps)}
  <Button {...args}>Button</Button>
{/snippet}

<Story name="Playground" args={{}} {template} />

<Story
  name="Variants"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button variant="solid" color="primary">Solid</Button>
<Button variant="soft" color="primary">Soft</Button>
<Button variant="ghost" color="primary">Ghost</Button>
<Button variant="surface" color="primary">Surface</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button variant="solid" color="primary">Solid</Button>
    <Button variant="soft" color="primary">Soft</Button>
    <Button variant="ghost" color="primary">Ghost</Button>
    <Button variant="surface" color="primary">Surface</Button>
  </StoryRow>
</Story>

<Story
  name="Semantic Colors"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button color="primary">Primary</Button>
<Button color="secondary">Secondary</Button>
<Button color="neutral">Neutral</Button>
<Button color="success">Success</Button>
<Button color="warning">Warning</Button>
<Button color="danger">Danger</Button>
<Button color="info">Info</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button color="primary">Primary</Button>
    <Button color="secondary">Secondary</Button>
    <Button color="neutral">Neutral</Button>
    <Button color="success">Success</Button>
    <Button color="warning">Warning</Button>
    <Button color="danger">Danger</Button>
    <Button color="info">Info</Button>
  </StoryRow>
</Story>

<Story
  name="Sizes"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </StoryRow>
</Story>

<Story
  name="With Icons"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button>
  {#snippet prefix()}<Icon role="add" />{/snippet}
  Add item
</Button>

<Button variant="soft" color="neutral">
  Continue
  {#snippet suffix()}<Icon role="chevron-right" />{/snippet}
</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button>
      {#snippet prefix()}<Icon role="add" />{/snippet}
      Add item
    </Button>
    <Button variant="soft" color="neutral">
      Continue
      {#snippet suffix()}<Icon role="chevron-right" />{/snippet}
    </Button>
  </StoryRow>
</Story>

<Story
  name="Loading and Disabled"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button loading>Saving</Button>
<Button disabled>Disabled</Button>
<Button disabled variant="soft">Disabled soft</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button loading>Saving</Button>
    <Button disabled>Disabled</Button>
    <Button disabled variant="soft">Disabled soft</Button>
  </StoryRow>
</Story>

<Story
  name="Border Options"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button variant="surface" color="neutral" border>Solid border</Button>
<Button variant="soft" color="primary" border borderColor="neutral">Neutral border</Button>
<Button variant="ghost" color="primary" border="dashed">Dashed border</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button variant="surface" color="neutral" border>Solid border</Button>
    <Button variant="soft" color="primary" border borderColor="neutral">Neutral border</Button>
    <Button variant="ghost" color="primary" border="dashed">Dashed border</Button>
  </StoryRow>
</Story>

<Story
  name="Strong Border Tone (Provider)"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<DodoProvider theme="light" borderTone="strong">
  <Button variant="surface" color="neutral" border>Surface</Button>
  <Button variant="soft" color="primary" border>Soft primary</Button>
  <Button variant="ghost" color="secondary" border>Ghost secondary</Button>
</DodoProvider>`,
      },
    },
  }}
  asChild
>
  <DodoProvider theme="light" borderTone="strong">
    <StoryRow padding="4px">
      <Button variant="surface" color="neutral" border>Surface</Button>
      <Button variant="soft" color="primary" border>Soft primary</Button>
      <Button variant="ghost" color="secondary" border>Ghost secondary</Button>
    </StoryRow>
  </DodoProvider>
</Story>

<Story
  name="Squircle Radius"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button cornerShape="squircle" radius="md">Squircle md</Button>
<Button cornerShape="squircle" radius="lg">Squircle lg</Button>
<Button cornerShape="squircle" radius="full" variant="soft">Squircle full</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button cornerShape="squircle" radius="md">Squircle md</Button>
    <Button cornerShape="squircle" radius="lg">Squircle lg</Button>
    <Button cornerShape="squircle" radius="full" variant="soft">Squircle full</Button>
  </StoryRow>
</Story>

<Story
  name="As Link"
  parameters={{
    backgrounds: { default: 'light' },
    docs: {
      source: {
        code: `<Button href="https://example.com" target="_blank" rel="noreferrer">Open link</Button>
<Button href="https://example.com" variant="soft" color="neutral">Soft link</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button href="https://example.com" target="_blank" rel="noreferrer">Open link</Button>
    <Button href="https://example.com" variant="soft" color="neutral">Soft link</Button>
  </StoryRow>
</Story>
