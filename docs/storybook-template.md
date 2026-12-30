# Storybook Template (v2)

Use this template for every public component. Goal: full prop docs, meaningful examples, minimal back-and-forth.

## Rules

- Use **Svelte CSF** (`defineMeta` / `<Story>`).
- Add `tags: ['autodocs']`.
- Document **every public prop** in `argTypes`:
  - `description`
  - `control` / `options` (when applicable)
  - `table.category` (group)
  - `table.type.summary`
  - `table.defaultValue.summary` (when there is a default)
- Also document props in source types/interfaces using JSDoc comments (`/** ... */`) on each prop — Storybook autodocs can pick these up.
- Export prop/types from component (`ComponentProps` and useful unions) and show type imports in docs/examples.
- Stories must be **meaningful** (no filler):
  - `Playground` (controls)
  - key variants/sizes/states
  - one real composition example (slot/icon/content) when relevant
  - edge case only if real
- **Dark mode**: include at least one `Dark` story using `DodoPreview theme="dark"` when needed (skip if global theme toolbar already covers it and no dark-specific behavior).
- Use Storybook global theme toolbar for interactive preview; use `DodoPreview` for explicit dark examples in docs.
- **Copy code must be correct** (no bullshit):
  - `docs.source.code` must be copy-pasteable and match what the story renders.
  - If the story shows multiple components, the code must show those same components.
  - If the story shows one component, the code shows one.
  - Never copy another component's code into a different component story.
  - Keep imports/names/props real (`Button` code for Button stories, `Link` for Link, etc.).

## Prop groups (standard)

- `Content` — children/prefix/suffix/label/snippets
- `Appearance` — variant/color/size/radius/shadow/highlight
- `Border` — border/borderTone/borderStyle/borderWidth/borderColor
- `State` — loading/disabled/fullWidth/etc.
- `Behavior` — href/type/external/callbacks
- `Accessibility` — aria-* / label props
- `Advanced` — class/ref/rest-passthrough notes

## Copy-paste template

```svelte
<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { ComponentProps } from 'svelte';
  import MyComponent from './MyComponent.svelte';
  import DodoPreview from '../../Layout/DodoPreview/DodoPreview.svelte';

  type MyComponentStoryProps = ComponentProps<typeof MyComponent>;

  const description = `
Short description: what it is, when to use, key behavior.

\`\`\`ts
import { MyComponent } from '@flightlesslabs/dodo-ui';
import type { MyComponentProps } from '@flightlesslabs/dodo-ui';
\`\`\`
`;

  const { Story } = defineMeta({
    title: '<Category>/MyComponent',
    component: MyComponent,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: { component: description },
        source: {
          language: 'svelte',
          code: `<MyComponent>Example</MyComponent>`,
        },
      },
    },
    argTypes: {
      // Content
      children: {
        control: false,
        description: 'Main content.',
        table: { category: 'Content', type: { summary: 'Snippet' } },
      },

      // Appearance
      variant: {
        control: { type: 'select' },
        options: ['solid', 'soft'],
        description: 'Visual style.',
        table: {
          category: 'Appearance',
          type: { summary: "'solid' | 'soft'" },
          defaultValue: { summary: 'solid' },
        },
      },

      // State
      disabled: {
        control: { type: 'boolean' },
        description: 'Disables interaction.',
        table: {
          category: 'State',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
    },
    args: {
      variant: 'solid',
      disabled: false,
    },
  });
</script>

{#snippet template(args: MyComponentStoryProps)}
  <MyComponent {...args}>Example</MyComponent>
{/snippet}

{#snippet darkTemplate(args: MyComponentStoryProps)}
  <DodoPreview theme="dark">
    <MyComponent {...args}>Example</MyComponent>
  </DodoPreview>
{/snippet}

<Story name="Playground" args={{}} {template} />

<Story
  name="Solid"
  args={{ variant: 'solid' }}
  {template}
  parameters={{ docs: { source: { code: `<MyComponent variant="solid">Example</MyComponent>` } } }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  {template}
  parameters={{ docs: { source: { code: `<MyComponent disabled>Example</MyComponent>` } } }}
/>

<Story
  name="Dark"
  args={{ variant: 'solid' }}
  template={darkTemplate}
  parameters={{
    docs: {
      source: {
        code: `<DodoPreview theme="dark">\n  <MyComponent variant="solid">Example</MyComponent>\n</DodoPreview>`,
      },
    },
  }}
/>
```

## Type docs (required)

- Export component props type: `export type MyComponentProps = ...`
- Add JSDoc on each prop in the type/interface.
- Export useful unions (`MyComponentVariant`, `MyComponentSize`, etc.) when they help consumers.
- In Storybook description, include a `import type { ... }` example.

## Dark mode pattern

- Global toolbar (`theme`: light/dark) controls canvas theme via `data-theme`.
- `DodoPreview` is used inside stories for explicit dark examples and local scopes.
- Do not duplicate every story in dark unless behavior differs.
