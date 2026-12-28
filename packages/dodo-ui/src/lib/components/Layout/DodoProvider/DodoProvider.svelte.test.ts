import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import DodoProvider from './DodoProvider.svelte';

describe('DodoProvider', () => {
  it('renders children and sets theme/density attributes', () => {
    const { container } = render(DodoProvider, {
      props: {
        theme: 'dark',
        density: 'compact',
      },
    });

    const wrapper = container.querySelector('.dodo-ui-DodoProvider');
    expect(wrapper).not.toBeNull();
    expect(wrapper?.getAttribute('data-theme')).toBe('dark');
    expect(wrapper?.getAttribute('data-density')).toBe('compact');
  });
});
