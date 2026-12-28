# TODO / Tasks

Status legend: `[ ]` todo, `[~]` in progress, `[x]` done, `[?]` blocked/needs decision

## Now (next session)

- [ ] Scaffold monorepo + `packages/dodo-ui` skeleton (Vite + Svelte + `@sveltejs/package`, Storybook svelte-vite, Vitest, svelte-check, ESLint, Prettier, TS config).
- [ ] Add Changesets setup (`.changeset/` config) and workspace scripts.
- [ ] Create base folder structure (`components/`, `styles/`, `utils/`, `types/`, `stores/`, `config/`, `index.ts`).
- [ ] Define token foundation (`styles/layers.scss`, `tokens.scss`, initial semantic tokens, dark mode via `data-theme`).
- [ ] Implement `cn` utility (`src/lib/utils/cn/`) + export.
- [ ] Implement `DodoProvider` (context + global store + theme/density/iconRoles scaffold).
- [ ] Implement `Icon` (name/role/children, role map, provider integration).
- [ ] Implement `Button` (Bits UI base, full visual props, tokens, stories/tests).

## Decisions still open (small)

- [ ] Final DodoProvider token override prop shape (CSS-var escape hatch details; recommended simple `tokens` record + normal `style/class`).
- [ ] Portal/overlay strategy for future Modal/Toast (use store/context + apply `data-theme` on portal root; confirm root `:root` behavior during scaffold).
- [ ] Exact token naming/taxonomy and Radix scale mapping (spacing scale locked; color/semantic naming still open).
- [ ] Final global store action names/API shape (keep small/explicit).

## Backlog

- [ ] `IconButton` component.
- [ ] More core components after token system stabilizes.
- [ ] Storybook docs: full prop docs + plenty of examples for every component (agent-authored).
- [ ] Storybook docs polish + GitHub Pages deploy workflow (`/dodo-ui/` base path).
- [ ] Future packages in monorepo (e.g. data grid).
- [ ] Publish pipeline / npm release flow with Changesets.
- [ ] Migration notes from v1 (optional).
