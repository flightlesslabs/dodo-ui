<script lang="ts" module>
  export type { LinkColor, LinkProps, LinkSize, LinkUnderline } from './types.js';
</script>

<script lang="ts">
  import { Button as BitsButton } from 'bits-ui';
  import './Link.scss';
  import Icon from '../../Media/Icon/Icon.svelte';
  import { cn } from '../../../utils/cn/cn.js';
  import type { LinkProps } from './types.js';

  let {
    children,
    prefix,
    suffix,
    color = 'primary',
    underline = 'hover',
    size = 'inherit',
    loading = false,
    disabled = false,
    external = false,
    type = 'button',
    href,
    class: className = '',
    ref = $bindable(null),
    ...restProps
  }: LinkProps = $props();

  const rest = $derived(restProps as Record<string, unknown>);
  const target = $derived((rest.target as string | undefined) ?? undefined);
  const rel = $derived((rest.rel as string | undefined) ?? undefined);
  const forwardedProps = $derived(restProps as unknown as Record<string, unknown>);

  const isDisabled = $derived(disabled || loading);
  const isAnchor = $derived(typeof href === 'string' && href.length > 0);

  const computedTarget = $derived(target ?? (external && isAnchor ? '_blank' : undefined));
  const computedRel = $derived(
    rel ?? (computedTarget === '_blank' ? 'noopener noreferrer' : undefined),
  );

  const classes = $derived(
    cn(
      'dodo-ui-Link',
      `color--${color}`,
      `underline--${underline}`,
      `size--${size}`,
      loading && 'is-loading',
      isDisabled && 'is-disabled',
      className,
    ),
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

  const passthroughProps = $derived.by(() => {
    const rest = { ...(forwardedProps as Record<string, unknown>) };
    delete rest.onclick;
    return rest;
  });
</script>

{#if isAnchor}
  <BitsButton.Root
    bind:ref
    class={classes}
    href={isDisabled ? undefined : href}
    aria-busy={loading || undefined}
    aria-disabled={isDisabled || undefined}
    data-loading={loading ? 'true' : undefined}
    tabindex={isDisabled ? -1 : undefined}
    {...passthroughProps}
    onclick={handleClick}
    target={computedTarget}
    rel={computedRel}
  >
    {#if loading}
      <span class="dodo-ui-Link__spinner" aria-hidden="true">
        <Icon role="spinner" spin />
      </span>
    {/if}
    {#if prefix}
      <span class="dodo-ui-Link__prefix">{@render prefix()}</span>
    {/if}
    <span class="dodo-ui-Link__label">{@render children?.()}</span>
    {#if suffix}
      <span class="dodo-ui-Link__suffix">{@render suffix()}</span>
    {/if}
  </BitsButton.Root>
{:else}
  <BitsButton.Root
    bind:ref
    class={classes}
    {type}
    disabled={isDisabled}
    aria-busy={loading || undefined}
    data-loading={loading ? 'true' : undefined}
    {...passthroughProps}
    onclick={handleClick}
  >
    {#if loading}
      <span class="dodo-ui-Link__spinner" aria-hidden="true">
        <Icon role="spinner" spin />
      </span>
    {/if}
    {#if prefix}
      <span class="dodo-ui-Link__prefix">{@render prefix()}</span>
    {/if}
    <span class="dodo-ui-Link__label">{@render children?.()}</span>
    {#if suffix}
      <span class="dodo-ui-Link__suffix">{@render suffix()}</span>
    {/if}
  </BitsButton.Root>
{/if}
