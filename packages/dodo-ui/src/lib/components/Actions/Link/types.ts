import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

export type LinkColor =
  'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type LinkUnderline = 'none' | 'hover' | 'always';
export type LinkSize = 'sm' | 'md' | 'lg' | 'inherit';

type CommonProps = {
  /** Link content. */
  children?: Snippet;
  /** Content before the label. */
  prefix?: Snippet;
  /** Content after the label. */
  suffix?: Snippet;
  /** Link color role. */
  color?: LinkColor;
  /** Underline behavior. */
  underline?: LinkUnderline;
  /** Text size. Use `inherit` to match surrounding text. */
  size?: LinkSize;
  /** Show loading state and block interaction. */
  loading?: boolean;
  /** Disabled state (works for both anchor and button modes). */
  disabled?: boolean;
  /** Open external links in a new tab and add safe rel defaults. */
  external?: boolean;
  /** Custom class name. */
  class?: string;
  /** Bindable element reference. */
  ref?: HTMLElement | null;
};

type AnchorModeProps = CommonProps &
  Omit<HTMLAnchorAttributes, 'children' | 'class' | 'href' | 'type' | 'prefix'> & {
    href: string;
    type?: never;
  };

type ButtonModeProps = CommonProps &
  Omit<HTMLButtonAttributes, 'children' | 'class' | 'type' | 'href' | 'prefix'> & {
    href?: never;
    type?: 'button' | 'submit' | 'reset';
  };

export type LinkProps = AnchorModeProps | ButtonModeProps;
