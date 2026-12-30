<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { ComponentProps } from 'svelte';
  import Button from './Button.svelte';
  import Icon from '../../Media/Icon/Icon.svelte';
  import StoryRow from '../../_internal/StoryRow.svelte';

  type ButtonStoryProps = ComponentProps<typeof Button>;

  const description = `
Button is the primary action component in Dodo UI. It wraps Bits UI Button behavior but exposes a Dodo-owned API.

Use it for actions (submit, confirm, open, save). When \`href\` is provided it renders as an anchor while keeping button styling.

\`\`\`ts
import { Button } from '@flightlesslabs/dodo-ui';
import type { ButtonProps, ButtonVariant, ButtonColor, ButtonSize } from '@flightlesslabs/dodo-ui';
\`\`\`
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
        options: ['primary', 'neutral', 'success', 'warning', 'danger', 'info'],
        description: 'Semantic color role.',
        table: {
          category: 'Appearance',
          type: { summary: "'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'" },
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
        description: 'Corner radius size.',
        table: {
          category: 'Appearance',
          type: { summary: "'none' | 'sm' | 'md' | 'lg' | 'full'" },
          defaultValue: { summary: 'md' },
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
        control: { type: 'boolean' },
        description: 'Enable border.',
        table: {
          category: 'Border',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
      borderTone: {
        control: { type: 'select' },
        options: ['soft', 'strong'],
        description: 'Border tone/strength.',
        table: {
          category: 'Border',
          type: { summary: "'soft' | 'strong'" },
          defaultValue: { summary: 'soft' },
        },
      },
      borderStyle: {
        control: { type: 'select' },
        options: ['solid', 'dashed', 'dotted', 'double'],
        description: 'Border line style.',
        table: {
          category: 'Border',
          type: { summary: "'solid' | 'dashed' | 'dotted' | 'double'" },
          defaultValue: { summary: 'solid' },
        },
      },
      borderWidth: {
        control: { type: 'select' },
        options: ['thin', 'md', 'thick'],
        description: 'Border width.',
        table: {
          category: 'Border',
          type: { summary: "'thin' | 'md' | 'thick'" },
          defaultValue: { summary: 'thin' },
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
      radius: 'md',
      shadow: 'none',
      highlight: 'none',
      border: false,
      borderTone: 'soft',
      borderStyle: 'solid',
      borderWidth: 'thin',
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
        code: `<Button variant="surface" color="neutral" border borderTone="soft">Soft border</Button>
<Button variant="surface" color="neutral" border borderTone="strong">Strong border</Button>
<Button variant="ghost" color="primary" border borderStyle="dashed">Dashed</Button>`,
      },
    },
  }}
  asChild
>
  <StoryRow padding="4px">
    <Button variant="surface" color="neutral" border borderTone="soft">Soft border</Button>
    <Button variant="surface" color="neutral" border borderTone="strong">Strong border</Button>
    <Button variant="ghost" color="primary" border borderStyle="dashed">Dashed</Button>
  </StoryRow>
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

