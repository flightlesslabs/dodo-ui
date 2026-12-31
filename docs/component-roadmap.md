# Component Roadmap (Dodo UI v2)

> Locked planning reference for what to build, in what order, and why.
> Status legend: `done` = implemented, `decided` = agreed but not built, `planned` = proposed.

## Baseline (current)

- Implemented/exported: `DodoProvider`, `DodoPreview`, `Icon`, `Button`, `Link`.
- Decided but not added yet: `Toggle`, `IconButton`.
- Locked system plan: `InputFrame` + `Input` + `Textarea` (token gaps first) — see `docs/todo.md`.

## Categories (locked)

| Category | Scope | Notes |
|---|---|---|
| `Layout/Utility` | Provider/scope/structural primitives | `DodoProvider`, `DodoPreview`; later `Separator`, `ScrollArea`, `AspectRatio`, portal utilities if exposed. |
| `Actions` | Click/press actions and links | Buttons, links, toggles, action groups/toolbars. |
| `Forms` | Input/selection/field primitives | Labels, text fields, selection controls, field/help/error wiring. |
| `Overlays` | Floating/layered UI | Tooltip/popover/dialog/menu etc. Requires overlay strategy (portal/presence/motion/scroll-lock/focus/z-index) before first overlay ships. |
| `Feedback/Status` | State/feedback indicators | Badge, alert, toast, progress, meter, skeleton. |
| `Navigation` | Moving between views/sections | Tabs, menus, breadcrumbs, pagination, nav menus. |
| `Data Display` | Presenting content/data | Avatar, card, table, accordion/collapsible, calendar display. `DataGrid` stays a separate package later. |

## Build stages (locked sequence)

Rule: ship primitives that establish token/patterns first (controls/fields/overlays), then composed patterns. Every component must follow Dodo rules (Svelte 5, no Bits UI type leakage, token-driven, Storybook stories, manifest+llms update, tests/checks as applicable, changeset per change).

### Stage 0 — Foundation (done)

| Component | Status | Category | Bits UI base | Description |
|---|---|---|---|---|
| `DodoProvider` | done | Layout/Utility | none | Global/local theme+density+icon+token scope; root DOM sync for global mode. |
| `DodoPreview` | done | Layout/Utility | none (uses DodoProvider) | Local themed preview frame for docs/examples. |
| `Icon` | done | Data Display (Media) | none (Iconify + local role data) | Semantic role icons + Iconify `name` + custom snippet. |
| `Button` | done | Actions | `Button` | Action/anchor button with variants/colors/sizes/loading/border/radius/shadow/highlight. |
| `Link` | done | Actions | `Button` | Anchor-first link with button-mode fallback, underline/loading/external behavior. |

### Stage 1 — Core actions + form primitives (next)

| Component | Status | Category | Bits UI base | Description / reason |
|---|---|---|---|---|
| `Toggle` | decided (next) | Actions | `Toggle` | Pressed/unpressed boolean control (icon/text). Replaces dropped Button toggle; establishes pressed-state token pattern. |
| `IconButton` | decided | Actions | `Button` (Dodo Button base) | Icon-only action button with required accessible label; standardized square sizes/hit area. |
| `ButtonGroup` | planned | Actions | none (composition) | Groups related Buttons/IconButtons (attached/split), manages radius/border/focus seams. |
| `Label` | planned | Forms | `Label` | Accessible label primitive with required/disabled/description association styling. |
| `InputFrame` | planned (locked) | Forms | none | Visual shell for textbox-like controls; owns border/bg/focus/invalid/disabled/readOnly; `prefix`/`suffix`; naked inner control. |
| `Input` | planned (locked) | Forms | none (native input) | Single-line text field built on `InputFrame`; bindable value/ref; native attrs passthrough. |
| `Textarea` | planned (locked) | Forms | none (native textarea) | Multiline text field built on `InputFrame` (multiline/top-aligned affixes/resize). |
| `Field` | planned | Forms | composition (`Label` + control + message) | Field wrapper for label/description/error/hint/required; unifies a11y IDs and spacing. |
| `FieldMessage` | planned | Forms | none | Helper for error/help/success text (may be folded into `Field` but kept explicit if reused). |
| `Checkbox` | planned | Forms | `Checkbox` | Boolean/indeterminate selection control with label/description/error integration. |
| `Switch` | planned | Forms | `Switch` | On/off setting control (form-friendly) with size/label/layout variants. |
| `RadioGroup` | planned | Forms | `Radio Group` | Mutually exclusive option set; includes item pattern/subcomponent API. |

### Stage 2 — Selection, overlays, feedback

| Component | Status | Category | Bits UI base | Description / reason |
|---|---|---|---|---|
| `Select` | planned | Forms | `Select` | Single-select dropdown for predefined options; keyboard + typeahead + form value. |
| `Combobox` | planned | Forms | `Combobox` | Searchable/filterable select (single first; multi later) for long option lists. |
| `Tooltip` | planned | Overlays | `Tooltip` | Non-interactive contextual hint; establishes portal/delay/motion defaults. |
| `Popover` | planned | Overlays | `Popover` | Anchored interactive overlay for small controls/custom content. |
| `Dialog` | planned | Overlays | `Dialog` | Modal dialog (focus trap, dismiss, scroll lock, portal); base for sheets/confirm patterns. |
| `AlertDialog` | planned | Overlays | `Alert Dialog` | Confirm/destructive interrupt dialog with explicit action/cancel semantics. |
| `Toast` | planned | Feedback/Status | none (custom; provider/queue API needed) | Ephemeral notifications; provider-scoped, nearest-wins model. |
| `Badge` | planned | Feedback/Status | none | Compact status/label pill (color/variant/size/icon/dot). |
| `Avatar` | planned | Data Display | `Avatar` | User/entity image with fallback initials/icon and sizes/shapes. |
| `Separator` | planned | Layout/Utility | `Separator` | Visual/content divider (horizontal/vertical), semantic where appropriate. |
| `ScrollArea` | planned | Layout/Utility | `Scroll Area` | Styled scrollbars/viewport wrapper for overlays and dense panels. |

### Stage 3 — Navigation + structure

| Component | Status | Category | Bits UI base | Description / reason |
|---|---|---|---|---|
| `Tabs` | planned | Navigation | `Tabs` | Section switching within a view; controlled/uncontrolled, indicator/size variants. |
| `Accordion` | planned | Data Display/Navigation | `Accordion` | Collapsible content sections (single/multiple). |
| `Collapsible` | planned | Data Display/Layout/Utility | `Collapsible` | One-region show/hide primitive (simpler than Accordion). |
| `DropdownMenu` | planned | Navigation/Overlays | `Dropdown Menu` | Action menu anchored to trigger (items/groups/checkbox/radio items). |
| `ContextMenu` | planned | Navigation/Overlays | `Context Menu` | Right-click/long-press contextual action menu. |
| `Breadcrumb` | planned | Navigation | none | Hierarchical location trail; anchor-first items. |
| `Pagination` | planned | Navigation | `Pagination` | Page navigation for lists/tables; compact + full modes. |
| `Card` | planned | Data Display | none | Surface container (header/body/footer/media slots) with border/shadow/radius tokens. |
| `Table` | planned | Data Display | none | Semantic table primitives/styling (Table/Head/Row/Cell/Caption); not data-grid behavior. |
| `Alert` | planned | Feedback/Status | none | Inline persistent status/message block (info/success/warning/danger, dismiss optional). |

### Stage 4 — Advanced / specialized

| Component | Status | Category | Bits UI base | Description / reason |
|---|---|---|---|---|
| `ToggleGroup` | planned | Actions/Forms | `Toggle Group` | Single/multi pressed-group control (toolbar/segmented choices). |
| `Slider` | planned | Forms | `Slider` | Range/value selection; thumb/track/focus token tuning. |
| `Progress` | planned | Feedback/Status | `Progress` | Determinate/indeterminate progress bar. |
| `Meter` | planned | Feedback/Status | `Meter` | Scalar value in known range (distinct semantics from Progress). |
| `Skeleton` | planned | Feedback/Status | none | Loading placeholders matching text/control/card shapes. |
| `Sheet` | planned | Overlays | `Dialog` (base) | Edge-anchored modal/panel; depends on Dialog/portal/motion decisions. |
| `LinkPreview` | planned | Overlays | `Link Preview` | Optional rich preview hover card (niche; after Popover/Tooltip). |
| `DateField` | planned | Forms | `Date Field` | Structured date input (segmented); prerequisite for picker UX. |
| `TimeField` | planned | Forms | `Time Field` | Structured time input. |
| `Calendar` | planned | Forms/Data Display | `Calendar` | Date selection grid; base for DatePicker. |
| `RangeCalendar` | planned | Forms/Data Display | `Range Calendar` | Date range selection grid. |
| `DatePicker` | planned | Forms | `Date Picker` | Composed field+popover+calendar date picker. |
| `DateRangePicker` | planned | Forms | `Date Range Picker` | Composed range date picker. |
| `DateRangeField` | planned | Forms | `Date Range Field` | Structured range date input. |
| `TimeRangeField` | planned | Forms | `Time Range Field` | Structured range time input. |
| `PINInput` | planned | Forms | `PIN Input` | OTP/code entry pattern. |
| `RatingGroup` | planned | Forms | `Rating Group` | Star/rating input. |
| `Toolbar` | planned | Actions/Layout/Utility | `Toolbar` | Grouped action controls with roving focus (pairs with ToggleGroup/IconButton). |
| `NavigationMenu` | planned | Navigation | `Navigation Menu` | Complex site-nav menus (defer; high styling complexity). |
| `Menubar` | planned | Navigation | `Menubar` | Desktop-app style menu bar (niche). |
| `Command` | planned | Navigation/Overlays | `Command` | Command palette/search list (power-user pattern; can move earlier if product needs). |
| `AspectRatio` | planned | Layout/Utility | `Aspect Ratio` | Media/layout constraint utility. |
| `DataGrid` | planned (separate package) | Data Display | none/custom | Heavy data table (sorting/filtering/virtualization/editing). Keep out of core `dodo-ui` initially. |

## Sequencing rationale

1. **Stage 1 first:** locks shared control/field patterns (sizing, spacing, invalid/focus/disabled/loading, label/help/error a11y) used by almost every later component.
2. **`Toggle` before other pressed controls:** already decided; defines pressed-state visuals/tokens reusable by `ToggleGroup`/toolbars/selectable controls.
3. **`IconButton` early:** common action primitive; prevents ad-hoc icon-only Button usage.
4. **InputFrame before input-like components:** one frame pattern reused by Input/Textarea/Search/Number/Date/Combobox.
5. **Overlays after form primitives:** overlays need stable button/input/field primitives inside them; also require overlay strategy decisions.
6. **Toast after provider/overlay decisions:** needs global queue/placement/lifecycle API (provider-scoped, nearest-wins fits Dodo model).
7. **Date/time pickers late:** highest composition and a11y complexity; build on InputFrame/Popover/Calendar/Field patterns.
8. **DataGrid separate:** avoids bloating core package and allows different release cadence.

## Definition of done (every component)

- Svelte 5 + `.scss`; token-driven (`--dodo-ui-*`); dark + density aware.
- No Bits UI type leakage. Public types in `types.ts` when 3+ public types or union-prop modes; export public types from `index.ts`.
- Native attrs passthrough to the real control/element where appropriate.
- Storybook story with description, controls/args, meaningful examples (incl. dark when applicable), copyable code that matches render.
- Update `docs/ai/component-manifest.json` and regenerate/check llms (`pnpm gen:ai-docs`, `pnpm gen:ai-docs:check`).
- Tests where logic is non-trivial; `svelte-check` clean as applicable.
- Add a Changeset entry per change.
- Overlay-specific prerequisite (before Stage 2 overlays): decide portal target, presence/motion pattern, z-index layering, scroll-lock/focus behavior.