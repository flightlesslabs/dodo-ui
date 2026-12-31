import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

export type ButtonVariant = 'solid' | 'soft' | 'ghost' | 'surface';
export type ButtonColor =
  'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';
export type ButtonCornerShape = 'round' | 'squircle';
export type ButtonShadow = 'none' | 'sm' | 'md' | 'lg';
export type ButtonHighlight = 'none' | 'subtle' | 'strong';
export type ButtonBorder = boolean | 'solid' | 'dashed';
export type ButtonBorderColor = 'role' | 'neutral';

type CommonProps = {
  /** Button content. */
  children?: Snippet;
  /** Content before the label (icon etc.). */
  prefix?: Snippet;
  /** Content after the label (icon etc.). */
  suffix?: Snippet;
  /** Visual variant. */
  variant?: ButtonVariant;
  /** Color role. */
  color?: ButtonColor;
  /** Size. */
  size?: ButtonSize;
  /** Corner radius. When omitted, radius follows the button size. */
  radius?: ButtonRadius;
  /** Corner shape (progressive enhancement; falls back to normal round corners). */
  cornerShape?: ButtonCornerShape;
  /** Outer shadow elevation. */
  shadow?: ButtonShadow;
  /** Inner highlight/reflection. */
  highlight?: ButtonHighlight;
  /** Border. `true`/`"solid"` enables a solid border; `"dashed"` enables a dashed border. */
  border?: ButtonBorder;
  /** Border color source. Use neutral to keep border gray regardless of color role. */
  borderColor?: ButtonBorderColor;
  /** Show loading state and block interaction. */
  loading?: boolean;
  /** Stretch to full width. */
  fullWidth?: boolean;
  /** Custom class name. */
  class?: string;
  /** Inline styles (merged with internal corner-shape style when `cornerShape` is set). */
  style?: string;
  /** Bindable element reference. */
  ref?: HTMLElement | null;
};

type ButtonModeProps = CommonProps &
  Omit<HTMLButtonAttributes, 'children' | 'class' | 'disabled' | 'type' | 'prefix'> & {
    href?: never;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
  };

type AnchorModeProps = CommonProps &
  Omit<HTMLAnchorAttributes, 'children' | 'class' | 'href' | 'type' | 'prefix'> & {
    href: string;
    type?: never;
    disabled?: boolean;
  };

export type ButtonProps = ButtonModeProps | AnchorModeProps;
