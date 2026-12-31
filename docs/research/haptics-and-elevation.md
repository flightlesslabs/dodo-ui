# Research: Haptics + Elevation Feedback (Parked)

Status: **research / parked** (no implementation yet)

## 1) CSS `corner-shape` (squircle) — what we learned

Source: MDN `corner-shape` (fetched 2026-03-11).

- `corner-shape` modifies corner geometry **inside the area defined by `border-radius`**.
- Relevant values for us: `round` (default) and `squircle`.
- Other values exist (`bevel`, `scoop`, `notch`, `square`, `superellipse()`), but we only care about squircle.
- Needs `border-radius > 0` to have effect.
- `corner-shape` affects background/border/outline/box-shadow/overflow clipping shape (good for consistent UI).
- **Limited availability / not Baseline** (per MDN). Must be treated as progressive enhancement.
- Feature detection: `@supports (corner-shape: round) { ... }`.

### Dodo direction (if/when adopted)
- Keep `radius` as size (`none/sm/md/lg/full`).
- Add shape token: `--dodo-ui-corner-shape: round;`
- Optional override surface:
  - Provider override: `overrides.cornerShape = 'round' | 'squircle'`
  - Component prop (e.g. Button): `cornerShape?: 'round' | 'squircle'` (overrides inherited token)
- Fallback: normal `border-radius` rendering when unsupported.

### Current prototype status
- A small prototype was added in code (token + override + Button prop + `@supports`) during discussion; treat as experimental until browser support decision is finalized.

## 2) Haptic feedback (sound / vibration)

Source: MDN Vibration API (fetched 2026-03-11).

### Vibration API reality
- Web API: `navigator.vibrate(pattern)`
- Pattern can be a single ms value or alternating vibrate/pause array.
- `navigator.vibrate(0)` cancels.
- **Limited availability** in practice; mostly mobile-oriented and browser/device dependent.
- Often requires secure context and a user gesture; behavior is inconsistent across platforms (especially iOS/Safari constraints can differ).
- Should never be required for core UX.

### Sound feedback reality
- No single "haptic sound" web API; this would mean playing small audio assets.
- Autoplay/user-gesture policies apply.
- Can become annoying; must be opt-in or very subtle and user-configurable.

### Recommendation for Dodo (parked)
Do **not** model as CSS tokens. Model as runtime feedback config + utilities.

Possible shape (future):
```ts
type DodoFeedbackConfig = {
  haptic?: 'off' | 'light';   // uses navigator.vibrate when supported
  sound?: 'off' | 'subtle';   // optional UI sounds
};
```

Provider idea (future):
```svelte
<DodoProvider feedback={{ haptic: 'off', sound: 'off' }} />
```

Design rules:
- Default **off**.
- Only trigger after explicit user interaction (click/tap/keyboard action).
- Respect user settings; provide global disable.
- No critical meaning conveyed only by haptics/sound.
- Keep patterns tiny (e.g. 10-15ms) if ever enabled.

## 3) Animated shadow / elevation feedback ("raising" UI)

This is a good fit for Dodo tokens (visual, CSS-driven).

### Goal
Give interaction feedback by changing elevation:
- hover/focus => element feels raised (shadow deeper/larger)
- active/press => element feels pressed (shadow reduced)
- focus-within (inputs/search) => raised above surface

### Token direction (proposal)
Keep existing static shadows (`--dodo-ui-shadow-sm/md/lg`) and add semantic elevation states:

```scss
--dodo-ui-elevation-rest: var(--dodo-ui-shadow-none);
--dodo-ui-elevation-hover: var(--dodo-ui-shadow-sm);
--dodo-ui-elevation-active: none;
--dodo-ui-elevation-focus: var(--dodo-ui-shadow-md); /* for inputs/search surfaces */
```

Or component-scoped internal vars (`--_btn-shadow-rest/hover/active`) mapped from global tokens.

### Motion rules
- Animate `box-shadow` with existing duration/ease tokens.
- Optional tiny `translateY(-1px)` on hover for "lift" (only where safe).
- On active, remove lift / reduce shadow.
- Respect `prefers-reduced-motion: reduce` (disable transitions/transform).

### Example pattern (Button)
```scss
.button {
  box-shadow: var(--_shadow-rest);
  transition: box-shadow var(--dodo-ui-duration-fast) var(--dodo-ui-ease-standard),
              transform var(--dodo-ui-duration-fast) var(--dodo-ui-ease-standard);
}
.button:hover { box-shadow: var(--_shadow-hover); transform: translateY(-1px); }
.button:active { box-shadow: var(--_shadow-active); transform: translateY(0); }
@media (prefers-reduced-motion: reduce) {
  .button { transition: none; transform: none; }
}
```

### Caveats
- Shadow animation can be more expensive than opacity/transform; keep subtle.
- Avoid layout shift (no size changes on hover).
- Ensure focus ring remains visible (shadow is not a focus indicator).
- Dark mode shadows need separate tuning (often lower opacity / different blur).

## Decisions locked (later implementation)

- **Scope/API:** Provider-only for v1 (no Button feedback prop). Global `DodoProvider` sets app default; nested local `DodoProvider` overrides a subtree. Nearest provider wins (same pattern as theme/density).
- **Architecture:** No store/event bus for interactions. Use **Dodo context for policy** + **small feedback utility for side effects** + **component triggers at interaction point** (press/click/keyboard action). No hover feedback.
- **Defaults/safety:** Default off. Trigger only after explicit user interaction. Silent no-op when unsupported. Respect user settings/accessibility; no meaning conveyed only by haptics/sound.
- **Platform notes:** Web Vibration API support is limited/inconsistent (especially iOS/Safari); sound has gesture/autoplay constraints. Haptics first candidate, sound later.

## Open questions (later)
- Do we want elevation tokens globally or per-component first?
- Should "raised on hover" be default for Button, or opt-in variant/prop?
- Should search/input use shadow elevation on focus-within by default?
- Exact feedback config shape (`feedback={{ haptics: 'off' | 'on' }}` vs boolean) and event types (`press` only vs `press/success/error`).
- Browser support threshold for making squircle a documented feature (vs experimental).
