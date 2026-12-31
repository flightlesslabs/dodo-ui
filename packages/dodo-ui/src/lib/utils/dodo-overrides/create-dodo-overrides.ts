import type { DodoResolvedTheme } from '../../types/theme.js';

export type DodoColorScale =
  | readonly [
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
    ]
  | {
      1: string;
      2: string;
      3: string;
      4: string;
      5: string;
      6: string;
      7: string;
      8: string;
      9: string;
      10: string;
      11: string;
      12: string;
    };

export type DodoColorRole =
  'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

export type DodoColorRoleInput =
  | DodoColorScale
  | {
      light: DodoColorScale;
      dark: DodoColorScale;
    };

export type DodoRadiusOverrides = Partial<{
  none: string;
  sm: string;
  md: string;
  lg: string;
  full: string;
}>;

export type DodoFontOverrides = Partial<{
  primary: string;
  secondary: string;
  mono: string;
}>;

export type DodoCornerShape = 'round' | 'squircle';

export type DodoOverrides = {
  colors?: Partial<Record<DodoColorRole, DodoColorRoleInput>>;
  radius?: DodoRadiusOverrides;
  font?: DodoFontOverrides;
  /** Corner shape for rounded corners (progressive enhancement). */
  cornerShape?: DodoCornerShape;
  /** Raw --dodo-ui-* CSS var escape hatch (wins over friendly keys). */
  tokens?: Partial<Record<`--dodo-ui-${string}`, string | number>>;
};

const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

function paletteName(role: DodoColorRole): string {
  return role === 'neutral' ? 'gray' : role;
}

function getScaleStep(scale: DodoColorScale, step: (typeof STEPS)[number]): string {
  if (Array.isArray(scale)) return String(scale[step - 1] ?? '');
  return String(scale[step]);
}

function isThemedScale(
  value: DodoColorRoleInput,
): value is { light: DodoColorScale; dark: DodoColorScale } {
  return typeof value === 'object' && value !== null && 'light' in value && 'dark' in value;
}

function resolveRoleScale(
  input: DodoColorRoleInput,
  resolvedTheme: DodoResolvedTheme,
): DodoColorScale {
  if (isThemedScale(input)) return input[resolvedTheme];
  return input;
}

/** Map a 12-step role scale to Dodo palette + semantic CSS vars. */
export function createDodoColorTokens(
  colors: Partial<Record<DodoColorRole, DodoColorRoleInput>> | undefined,
  resolvedTheme: DodoResolvedTheme,
): Record<string, string> {
  if (!colors) return {};
  const out: Record<string, string> = {};

  for (const [role, input] of Object.entries(colors) as [DodoColorRole, DodoColorRoleInput][]) {
    if (!input) continue;
    const scale = resolveRoleScale(input, resolvedTheme);
    const palette = paletteName(role);

    for (const step of STEPS) {
      const value = getScaleStep(scale, step);
      if (value) out[`--dodo-ui-color-palette-${palette}-${step}`] = value;
    }

    // Semantic mapping (matches current token contract)
    out[`--dodo-ui-color-${role}-solid`] = `var(--dodo-ui-color-palette-${palette}-9)`;
    out[`--dodo-ui-color-${role}-solid-hover`] = `var(--dodo-ui-color-palette-${palette}-10)`;
    out[`--dodo-ui-color-${role}-solid-active`] = `var(--dodo-ui-color-palette-${palette}-11)`;
    out[`--dodo-ui-color-${role}-soft`] = `var(--dodo-ui-color-palette-${palette}-3)`;
    out[`--dodo-ui-color-${role}-soft-hover`] = `var(--dodo-ui-color-palette-${palette}-4)`;
    out[`--dodo-ui-color-${role}-soft-active`] = `var(--dodo-ui-color-palette-${palette}-5)`;
    out[`--dodo-ui-color-${role}-soft-fg`] = `var(--dodo-ui-color-palette-${palette}-11)`;
    out[`--dodo-ui-color-${role}-border`] = `var(--dodo-ui-color-palette-${palette}-7)`;
    out[`--dodo-ui-color-${role}-border-strong`] = `var(--dodo-ui-color-palette-${palette}-8)`;
  }

  return out;
}

export function createDodoOverrideTokens(
  overrides: DodoOverrides | undefined,
  resolvedTheme: DodoResolvedTheme,
): Record<string, string> {
  if (!overrides) return {};

  const out: Record<string, string> = {
    ...createDodoColorTokens(overrides.colors, resolvedTheme),
  };

  if (overrides.radius) {
    for (const [key, value] of Object.entries(overrides.radius)) {
      if (value != null) out[`--dodo-ui-radius-${key}`] = String(value);
    }
  }

  if (overrides.font) {
    for (const [key, value] of Object.entries(overrides.font)) {
      if (value != null) out[`--dodo-ui-font-${key}`] = String(value);
    }
  }

  if (overrides.cornerShape) {
    out['--dodo-ui-corner-shape'] = overrides.cornerShape;
  }

  if (overrides.tokens) {
    for (const [key, value] of Object.entries(overrides.tokens)) {
      if (value != null) out[key] = String(value);
    }
  }

  return out;
}
