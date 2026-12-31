<script lang="ts" module>
  export type {
    ButtonBorder,
    ButtonBorderColor,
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
    radius,
    cornerShape,
    shadow = 'none',
    highlight = 'none',
    border = false,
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
  }: ButtonProps = $props();

  const isDisabled = $derived(disabled || loading);
  const hasBorder = $derived(border === true || border === 'solid' || border === 'dashed');
  const borderStyle = $derived(border === 'dashed' ? 'dashed' : 'solid');
  const forwardedProps = $derived.by(() => {
    const rest = { ...(restProps as unknown as Record<string, unknown>) };
    delete rest.onclick;
    return rest;
  });
  const mergedStyle = $derived(
    [cornerShape ? `--dodo-ui-corner-shape: ${cornerShape}` : undefined, styleProp]
      .filter(Boolean)
      .join('; ') || undefined,
  );

  function handleClick(event: MouseEvent) {
    if (isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const onclick = (restProps as unknown as { onclick?: (event: MouseEvent) => void }).onclick;
    onclick?.(event);
  }

  const classes = $derived(
    cn(
      'dodo-ui-Button',
      `variant--${variant}`,
      `color--${color}`,
      `size--${size}`,
      radius && `radius--${radius}`,
      `shadow--${shadow}`,
      `highlight--${highlight}`,
      hasBorder && 'has-border',
      hasBorder && `border-style--${borderStyle}`,
      `border-color--${borderColor}`,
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
    onclick={handleClick}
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
    onclick={handleClick}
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
