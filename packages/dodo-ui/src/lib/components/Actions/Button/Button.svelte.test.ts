import { fireEvent, render } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Harness from './Button.test.svelte';
import SlotsHarness from './Button.slots.test.svelte';

describe('Button', () => {
  it('renders a button with default classes', () => {
    const { getByRole } = render(Harness, { props: { label: 'Save' } });
    const btn = getByRole('button', { name: 'Save' });
    expect(btn.className).toContain('dodo-ui-Button');
    expect(btn.className).toContain('variant--solid');
    expect(btn.className).toContain('color--primary');
    expect(btn.className).toContain('size--md');
    expect(btn.className).not.toContain('radius--');
  });

  it('applies semantic color class (secondary)', () => {
    const { getByRole } = render(Harness, { props: { label: 'Secondary', color: 'secondary' } });
    const btn = getByRole('button', { name: 'Secondary' });
    expect(btn.className).toContain('color--secondary');
  });

  it('uses explicit radius override when provided', () => {
    const { getByRole } = render(Harness, { props: { label: 'Round', radius: 'full' } });
    const btn = getByRole('button', { name: 'Round' });
    expect(btn.className).toContain('radius--full');
  });

  it('renders as anchor when href is provided', () => {
    const { getByRole } = render(Harness, { props: { label: 'Docs', href: '/docs' } });
    const link = getByRole('link', { name: 'Docs' });
    expect(link.getAttribute('href')).toBe('/docs');
  });

  it('disables interaction when loading', () => {
    const onClick = vi.fn();
    const { getByRole } = render(Harness, {
      props: { label: 'Send', loading: true, onclick: onClick },
    });
    const btn = getByRole('button', { name: 'Send' });
    expect(btn).toBeDisabled();
    expect(btn.getAttribute('aria-busy')).toBe('true');
  });

  it('renders loading anchor as non-interactive (no href, blocked click)', async () => {
    const onClick = vi.fn();
    const { getByText } = render(Harness, {
      props: { label: 'Loading link', href: '/docs', loading: true, onclick: onClick },
    });
    const label = getByText('Loading link');
    const el = label.closest('a,button') as HTMLElement | null;
    expect(el).not.toBeNull();
    expect(el?.getAttribute('href')).toBeNull();
    expect(el?.getAttribute('aria-disabled')).toBe('true');
    expect(el?.getAttribute('aria-busy')).toBe('true');
    expect(el?.getAttribute('tabindex')).toBe('-1');
    await fireEvent.click(el as Element);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('blocks click for disabled anchor', async () => {
    const onClick = vi.fn();
    const { getByText } = render(Harness, {
      props: { label: 'Disabled link', href: '/docs', disabled: true, onclick: onClick },
    });
    const el = getByText('Disabled link').closest('a,button') as HTMLElement | null;
    expect(el).not.toBeNull();
    expect(el?.getAttribute('href')).toBeNull();
    expect(el?.getAttribute('aria-disabled')).toBe('true');
    expect(el?.getAttribute('tabindex')).toBe('-1');
    await fireEvent.click(el as Element);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders prefix and suffix slots', () => {
    const { getByTestId, getByRole } = render(SlotsHarness);
    getByRole('button', { name: 'P Label S' });
    expect(getByTestId('prefix').textContent).toBe('P');
    expect(getByTestId('suffix').textContent).toBe('S');
  });

  it('applies fullWidth and neutral border color classes', () => {
    const { getByRole } = render(Harness, {
      props: { label: 'Wide', fullWidth: true, border: true, borderColor: 'neutral' },
    });
    const btn = getByRole('button', { name: 'Wide' });
    expect(btn.className).toContain('full-width');
    expect(btn.className).toContain('has-border');
    expect(btn.className).toContain('border-color--neutral');
  });

  it('passes through native attributes', () => {
    const { getByRole } = render(Harness, {
      props: { label: 'Aria', id: 'my-btn', 'aria-label': 'Custom label', 'data-testid': 'btn' },
    });
    const btn = getByRole('button', { name: 'Custom label' });
    expect(btn.getAttribute('id')).toBe('my-btn');
    expect(btn.getAttribute('data-testid')).toBe('btn');
  });
});
