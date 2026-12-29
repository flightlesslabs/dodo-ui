import { render } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Harness from './Button.test.svelte';

describe('Button', () => {
  it('renders a button with default classes', () => {
    const { getByRole } = render(Harness, { props: { label: 'Save' } });
    const btn = getByRole('button', { name: 'Save' });
    expect(btn.className).toContain('dodo-ui-Button');
    expect(btn.className).toContain('variant--solid');
    expect(btn.className).toContain('color--primary');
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
});
