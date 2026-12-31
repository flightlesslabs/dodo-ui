# Dodo UI v2 - Project Docs

This folder is the source of truth for design decisions, tasks, and internal component specs so work can continue across machines without relying on chat memory.

**User-facing docs** live in Storybook (`Docs/*` and component pages). **AI docs** are generated from `docs/ai/component-manifest.json`.

## Index

- [Decisions](./decisions.md) - confirmed decisions and open questions
- [TODO / Tasks](./todo.md) - planned work and status
- [Design Tokens](./design-tokens.md) - token system plan (color, icons, spacing, etc.)
- [References / Inspiration](./references.md) - curated UI/interaction references
- [UI Polish Notes](./ui-polish-notes.md) - practical motion/visual polish rules
- [Storybook template](./storybook-template.md) - standard story/docs pattern (props, types, dark mode)
- [Research / Haptics and elevation](./research/haptics-and-elevation.md) - parked research notes (corner-shape, vibration/sound feedback, elevation shadows)
- [AI manifest](./ai/component-manifest.json) - structured AI source of truth (generates `packages/dodo-ui/public/llms.txt`)

### Internal component specs (not user docs)
- [Components / Button](./components/button.md)
- [Components / Link](./components/link.md)
- [Components / DodoProvider](./components/dodo-provider.md)
- [Components / Icon](./components/icon.md)

## Project goal (current)

Rebuild Dodo UI as a fresh v2 Svelte 5 component library (monorepo-ready), using design tokens and a clean API. Start small (a few core components) and use them to shape the token system.
