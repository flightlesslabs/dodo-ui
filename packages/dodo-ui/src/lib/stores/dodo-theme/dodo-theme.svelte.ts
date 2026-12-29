import type {
  DodoDensity,
  DodoIconStyle,
  DodoResolvedTheme,
  DodoThemeMode,
} from '../../types/theme.js';

export interface DodoThemeStore {
  readonly theme: DodoThemeMode;
  readonly resolvedTheme: DodoResolvedTheme;
  readonly density: DodoDensity;
  readonly iconStyle: DodoIconStyle;
  setTheme: (next: DodoThemeMode) => void;
  setResolvedTheme: (next: DodoResolvedTheme) => void;
  setDensity: (next: DodoDensity) => void;
  setIconStyle: (next: DodoIconStyle) => void;
}

function createDodoThemeStore(): DodoThemeStore {
  let theme = $state<DodoThemeMode>('auto');
  let resolvedTheme = $state<DodoResolvedTheme>('light');
  let density = $state<DodoDensity>('comfortable');
  let iconStyle = $state<DodoIconStyle>('line');

  return {
    get theme() {
      return theme;
    },
    get resolvedTheme() {
      return resolvedTheme;
    },
    get density() {
      return density;
    },
    get iconStyle() {
      return iconStyle;
    },
    setTheme(next: DodoThemeMode): void {
      if (theme !== next) theme = next;
    },
    setResolvedTheme(next: DodoResolvedTheme): void {
      if (resolvedTheme !== next) resolvedTheme = next;
    },
    setDensity(next: DodoDensity): void {
      if (density !== next) density = next;
    },
    setIconStyle(next: DodoIconStyle): void {
      if (iconStyle !== next) iconStyle = next;
    },
  };
}

/** Global Dodo UI store (root provider scope). */
export const dodoTheme = createDodoThemeStore();
