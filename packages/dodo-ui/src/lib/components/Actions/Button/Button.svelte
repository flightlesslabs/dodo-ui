<script lang="ts" module>
  export type {
    ButtonBorderColor,
    ButtonBorderStyle,
    ButtonBorderTone,
    ButtonBorderWidth,
    ButtonColor,
    ButtonCornerShape,
    ButtonHighlight,
    ButtonProps,
    ButtonRadius,
    ButtonShadow,
    ButtonSize,
    ButtonVariant,
  } from './types.js';
</script>

<script lang="ts">
  import { Button as BitsButton } from 'bits-ui';
  import './Button.scss';
  import Icon from '../../Media/Icon/Icon.svelte';
  import { cn } from '../../../utils/cn/cn.js';
  import type { ButtonProps } from './types.js';

  let {
    children,
    prefix,
    suffix,
    variant = 'solid',
    color = 'primary',
    size = 'md',
    radius = 'md',
    cornerShape,
    shadow = 'none',
    highlight = 'none',
    border = false,
    borderTone = 'soft',
    borderStyle = 'solid',
    borderWidth = 'thin',
    borderColor = 'role',
    loading = false,
    fullWidth = false,
    disabled = false,
    type = 'button',
    href,
    class: className = '',
    style: styleProp = undefined,
    ref = $bindable(null),
    ...restProps
  }: ButtonProps & { style?: string } = $props();

  const isDisabled = $derived(disabled || loading);
  const forwardedProps = $derived(restProps as unknown as Record<string, unknown>);
  const mergedStyle = $derived(
    [cornerShape ? `--dodo-ui-corner-shape: ${cornerShape}` : undefined, styleProp]
      .filter(Boolean)
      .join('; ') || undefined,
  );

  const classes = $derived(
    cn(
      'dodo-ui-Button',
      `variant--${variant}`,
      `color--${color}`,
      `size--${size}`,
      `radius--${radius}`,
      `shadow--${shadow}`,
      `highlight--${highlight}`,
      `border-tone--${borderTone}`,
      `border-style--${borderStyle}`,
      `border-width--${borderWidth}`,
      `border-color--${borderColor}`,
      border && 'has-border',
      loading && 'is-loading',
      fullWidth && 'full-width',
      className,
    ),
  );
</script>

{#if href}
  <BitsButton.Root
    bind:ref
    class={classes}
    style={mergedStyle}
    href={isDisabled ? undefined : href}
    aria-busy={loading || undefined}
    aria-disabled={isDisabled || undefined}
    data-loading={loading ? 'true' : undefined}
    tabindex={isDisabled ? -1 : undefined}
    {...forwardedProps}
  >
    {#if loading}
      <span class="dodo-ui-Button__spinner" aria-hidden="true">
        <Icon role="spinner" spin />
      </span>
    {/if}
    {#if prefix}
      <span class="dodo-ui-Button__prefix">{@render prefix()}</span>
    {/if}
    <span class="dodo-ui-Button__label">{@render children?.()}</span>
    {#if suffix}
      <span class="dodo-ui-Button__suffix">{@render suffix()}</span>
    {/if}
  </BitsButton.Root>
{:else}
  <BitsButton.Root
    bind:ref
    class={classes}
    style={mergedStyle}
    {type}
    disabled={isDisabled}
    aria-busy={loading || undefined}
    data-loading={loading ? 'true' : undefined}
    {...forwardedProps}
  >
    {#if loading}
      <span class="dodo-ui-Button__spinner" aria-hidden="true">
        <Icon role="spinner" spin />
      </span>
    {/if}
    {#if prefix}
      <span class="dodo-ui-Button__prefix">{@render prefix()}</span>
    {/if}
    <span class="dodo-ui-Button__label">{@render children?.()}</span>
    {#if suffix}
      <span class="dodo-ui-Button__suffix">{@render suffix()}</span>
    {/if}
  </BitsButton.Root>
{/if}
