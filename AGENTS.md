# Dodo UI v2 (working name)

This repository is the **v2 rework** of Dodo UI (Svelte 5 component library). The old `dodo-ui` folder may exist next to this repo on some machines as a read-only reference; do **not** depend on it. Everything needed to continue work must live in this repo.

## Source of truth (read first)

- `docs/plan.md` — current roadmap, milestones, and task status.
- `docs/decisions/` — Architecture/Design Decision Records (ADRs). Read relevant ADRs before changing direction.
- `skills/` is not used; AI skills are installed under `.agents/skills/`.
- Installed skills (project-local, committed):
  - `.agents/skills/hashira/SKILL.md` (base rules)
  - `.agents/skills/hashira-svelte-ui/SKILL.md` (Svelte UI library rules)

When starting work on any machine/session: read this file, then `docs/plan.md`, then the relevant ADRs/skill files.

## Project goals

- Rebuild Dodo UI as a modern, token-based, customizable Svelte 5 design system.
- Full redesign is allowed; old components/APIs are reference only (no compatibility requirement unless an ADR says otherwise).
- Keep the work multi-PC friendly: decisions, tasks, rules, and setup live in the repo (no reliance on AI/machine memory).

## References (use judiciously)

- Radix Colors / Radix Themes: color system & component behavior/structure inspiration (primary visual reference).
- Open Props: token/modern CSS ideas.
- Material Design 3 (M3): reference for token/role system thinking and component behavior patterns (adapt selectively; not a visual/style target).
- MUI: **component/feature variety reference only** (not a styling reference; its styling is not the direction).

## Non-negotiable constraints

- **Svelte 5** only.
- **Bits UI** is the base for interactive/accessible primitives where appropriate.
- **Design tokens** are the foundation (CSS custom properties). Components consume tokens, not hard-coded values.
- **Colors:** Radix Colors-inspired system (1–12 scale philosophy, semantic roles). Use Radix colors as the base; pick one flavor per semantic condition (`primary`, `success`, `warning`, `error`, `info`, etc.). Support customization now and user-defined custom colors later.
- **No utility-class styling.** Do not use Tailwind-style utility classes in markup (no class soup). Styling stays semantic and token-driven. We may provide a small set of intentional, shareable component/layout classes. **Tailwind is reference only** (scales/ideas) — do not install Tailwind.
- **Themes:** light and dark only for now (built on the token system).
- **Density:** global layout/density modes (`compact`, `normal`, `comfortable` as the initial set) with a provider to set/override locally.
- **CSS/SCSS:** author in SCSS where useful, but **export/ship CSS**. Do not require consumers to have Sass. Use modern CSS features supported by fairly new browsers (`:has()`, `color-mix()`, `light-dark()`, cascade layers, container queries, etc.).
- **Shadows:** reduce shadow tokens (minimal, intentional).
- **A11y:** WCAG 2.2 AA baseline where applicable. Prefer Bits UI primitives for keyboard/focus/ARIA behavior; verify and fill gaps.
- **Package shape:** combine `dodo-ui` / `dodo-ui-*` packages into a single core package (breaking change). `dodo-core-attributes` disposition is TBD (see ADR/plan). Deprecate old split packages later.
- **Versioning:** use Changesets for release management, but do not keep/import old changelog history; start fresh for v2.
- **Docs/homepage:** rebuild docs and homepage from scratch (old ones are reference only).

## Repo workflow

- Working branch for this rework: `feat/design-system-v2` (base: `main`).
- Keep `main`/old structure intact as reference until v2 is ready.
- Prefer small, verifiable commits with clear messages.
- When a meaningful decision is made, add/update an ADR in `docs/decisions/`.
- When scope/status changes, update `docs/plan.md` in the same change.

## Dev setup

- Node: see `.nvmrc` (Node 26).
- Package manager: `pnpm` (repo uses pnpm workspace).
- Install: `pnpm install`
- Build: `pnpm build` (verify after structural changes)

## Definition of done (for changes)

- Follows hashira + this file's constraints.
- Tokens/CSS variables used (no hard-coded colors/spacing when a token exists).
- Accessible by default (labels, focus, keyboard, semantics, contrast considerations).
- No Tailwind/utility-class creep.
- Docs/plan/ADR updated when behavior or decisions change.
- Builds/checks pass for the touched scope.
