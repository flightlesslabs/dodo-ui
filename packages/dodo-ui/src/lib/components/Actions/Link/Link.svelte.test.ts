import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Harness from './Link.test.svelte';

describe('Link', () => {
  it('renders as anchor when href is provided', () => {
    const { getByRole } = render(Harness, { props: { label: 'Docs', href: '/docs' } });
    const link = getByRole('link', { name: 'Docs' });
    expect(link.className).toContain('dodo-ui-Link');
    expect(link.getAttribute('href')).toBe('/docs');
  });

  it('renders as button when href is not provided', () => {
    const { getByRole } = render(Harness, { props: { label: 'Action' } });
    const btn = getByRole('button', { name: 'Action' });
    expect(btn.className).toContain('dodo-ui-Link');
  });

  it('applies underline and color classes', () => {
    const { getByRole } = render(Harness, {
      props: { label: 'Always', href: '/x', underline: 'always', color: 'danger' },
    });
    const link = getByRole('link', { name: 'Always' });
    expect(link.className).toContain('underline--always');
    expect(link.className).toContain('color--danger');
  });
});
