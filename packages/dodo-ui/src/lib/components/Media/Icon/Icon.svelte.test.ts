import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Icon from './Icon.svelte';

describe('Icon', () => {
  it('renders a decorative icon by default', () => {
    const { container } = render(Icon, { props: { name: 'ph:check' } });
    const icon = container.querySelector('.dodo-ui-Icon');
    expect(icon).not.toBeNull();
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
  });

  it('renders an accessible icon when label is provided', () => {
    const { container } = render(Icon, { props: { name: 'ph:check', label: 'Success' } });
    const icon = container.querySelector('.dodo-ui-Icon');
    expect(icon?.getAttribute('aria-label')).toBe('Success');
    expect(icon?.getAttribute('role')).toBe('img');
  });

  it('renders a role icon using bundled local data', () => {
    const { container } = render(Icon, { props: { role: 'check' } });
    const svg = container.querySelector('.dodo-ui-Icon svg');
    expect(svg).not.toBeNull();
  });
});
