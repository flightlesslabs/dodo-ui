# UI Polish Notes (Dodo UI v2)

Practical rules to apply when building components. Distilled from references (notably Emil Kowalski / aiforui.dev skills + common UI polish patterns).

## Motion / Animation
- Animate `transform` and `opacity` first; avoid layout-triggering properties (`width`, `top`, etc.).
- Use short, functional motion (matches our token direction: 120-180ms, subtle).
- Enter/exit interactions should usually use `ease-out`-style feel; avoid sluggish `ease-in` for UI popovers/dropdowns.
- Respect `prefers-reduced-motion` (required by Dodo decisions).
- Interruptible animations should not jump/restart badly (test hover/press/open/close mid-animation).
- Don’t use `transition: all`; list exact properties.
- Keep animated blur small (if ever used) and avoid expensive effects by default.
- For shadow animation on small surfaces, `box-shadow` transition is acceptable (our rule); prefer nearby elevation steps.

## Visual Polish
- Use `tabular-nums` for changing numeric values (`font-variant-numeric: tabular-nums`) where alignment matters.
- Large headings can use tighter tracking; body text should keep readable line length.
- Buttons/pressable controls should feel responsive (subtle active state; avoid sluggish feedback).
- Use `transform-origin` at trigger for popovers/menus (dialogs/modals stay centered).
- Prefer token-driven radii/shadows/borders; avoid ad-hoc values.

## Text / Content
- Pluralize labels correctly (`1 item` vs `2 items`).
- Avoid stale relative timestamps for old content (switch to absolute date after a threshold).
- Handle long/empty/unusual content gracefully (layout should not break).

## Dodo-specific reminders
- Use `--dodo-ui-*` tokens only (no inline magic spacing/colors).
- Prefix/suffix icon gap <= outer edge padding (Button rule).
- Dark mode elevation = shadow + surface lift + subtle edge/highlight (not shadow alone).
- Internal icons use semantic roles, not hardcoded icon names.
