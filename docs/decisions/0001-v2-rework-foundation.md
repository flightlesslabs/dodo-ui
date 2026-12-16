# ADR 0001 — v2 Rework Foundation

- Status: Accepted
- Date: 2026-12-14
- Decision makers: project owner (via chat)

## Context

Dodo UI exists as a Svelte 5 UI library monorepo (`@flightlesslabs/dodo-ui` + addon packages). We want a major redesign/rebuild with a modern token-based system, while keeping the old version available for reference and keeping work portable across multiple PCs/AI sessions.

## Decisions

### 1. Workspace / repo setup

- Keep the old local folder (`dodo-ui`) as reference.
- Create a fresh working copy as `dodo-ui-v2` (folder name for now) cloned from the same repo.
- `origin` remains `git@github.com:flightlesslabs/dodo-ui.git`.
- Rework branch: `feat/design-system-v2`.
- The project name/package rename is **deferred** (working identity remains dodo-ui for now).

### 2. Source of truth in repo

- All rules/tasks/decisions must live in the repo (no AI memory / no machine-specific memory).
- Canonical files: `AGENTS.md`, `docs/plan.md`, `docs/decisions/*`.
- Hashira skills are committed under `.agents/skills/`.

### 3. Technical direction

- Svelte 5 only.
- Bits UI remains the accessibility/behavior primitive base.
- Design tokens (CSS custom properties) are the styling foundation.
- Colors follow Radix Colors philosophy (1–12 scales, semantic roles). Radix colors used as base.
- Semantic color conditions include `primary`, `success`, `warning`, `error`, `info` (extensible).
- Light and dark themes only for now.
- Customization: token overrides now; user-defined custom colors later.
- Density modes: global (`compact`, `normal`, `comfortable` initial set) with a provider for local overrides.
- Modern CSS features are allowed/expected for fairly new browsers: `:has()`, `color-mix()`, `light-dark()`, cascade layers, container queries, etc.
- SCSS may be used as authoring tool, but shipped output is CSS; consumers must not need Sass.

### 4. Styling rules

- No utility-class styling in markup (no Tailwind-like class soup).
- Tailwind is **reference only** (scales/ideas such as radius/spacing). Do not install Tailwind. (Clarified 2026-12-16.)
- Small intentional shareable semantic/layout classes are allowed when designed deliberately.
- Shadows are reduced to a minimal token set.

### 5. Package architecture

- Combine `dodo-ui` and `dodo-ui-*` addon packages into one core package (breaking change).
- `dodo-core-attributes` disposition TBD (merge or keep) — decide during Milestone 2.
- Old split packages will be deprecated later.
- Use Changesets for release management; do not carry over old changelog history.

### 6. Scope

- Full redesign freedom; old components are reference only.
- Docs and homepage will be rebuilt from scratch.
- Data grid is a future separate sub-repo (not in core initial scope).

### 7. Quality

- A11y baseline: WCAG 2.2 AA where applicable.
- Use Bits UI for accessible primitives; verify behavior.
- Tests/storybook/docs to be rebuilt/updated as components are rebuilt.

## Consequences

- v2 will intentionally break API/package boundaries.
- A token migration from old SCSS variables/mixins to CSS custom properties is required.
- Consumers will get plain CSS imports, not Sass.
- The repo must carry enough context for handoff across machines.
