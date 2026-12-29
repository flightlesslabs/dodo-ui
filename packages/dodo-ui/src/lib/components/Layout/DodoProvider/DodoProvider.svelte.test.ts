import { render, waitFor, cleanup } from '@testing-library/svelte';
import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import DodoProvider from './DodoProvider.svelte';
import { dodoTheme } from '../../../stores/dodo-theme/dodo-theme.svelte.js';

describe('DodoProvider', () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    dodoTheme.setTheme('auto');
    dodoTheme.setResolvedTheme('light');
    dodoTheme.setDensity('comfortable');
    dodoTheme.setIconStyle('line');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-density');
    document.documentElement.style.colorScheme = '';
  });

  it('renders children and sets theme/density attributes (local scope)', () => {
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

  it('applies token overrides as CSS variables', () => {
    const { container } = render(DodoProvider, {
      props: {
        theme: 'light',
        tokens: {
          '--dodo-ui-color-primary-solid': 'rebeccapurple',
        },
      },
    });

    const wrapper = container.querySelector('.dodo-ui-DodoProvider') as HTMLElement | null;
    expect(wrapper?.style.getPropertyValue('--dodo-ui-color-primary-solid')).toBe('rebeccapurple');
  });

  it('global provider syncs dodoTheme store and root html attributes', async () => {
    render(DodoProvider, {
      props: {
        global: true,
        theme: 'dark',
        density: 'compact',
      },
    });

    await waitFor(() => {
      expect(dodoTheme.theme).toBe('dark');
      expect(dodoTheme.resolvedTheme).toBe('dark');
      expect(dodoTheme.density).toBe('compact');
      expect(document.documentElement.dataset.theme).toBe('dark');
      expect(document.documentElement.dataset.density).toBe('compact');
    });
  });

  it('local provider does not mutate global store/root', async () => {
    dodoTheme.setTheme('auto');
    dodoTheme.setResolvedTheme('light');
    dodoTheme.setDensity('comfortable');
    document.documentElement.dataset.theme = 'light';
    document.documentElement.dataset.density = 'comfortable';

    render(DodoProvider, {
      props: {
        theme: 'dark',
        density: 'compact',
      },
    });

    await waitFor(() => {
      expect(dodoTheme.theme).toBe('auto');
      expect(dodoTheme.density).toBe('comfortable');
      expect(document.documentElement.dataset.theme).toBe('light');
      expect(document.documentElement.dataset.density).toBe('comfortable');
    });
  });

  it('dodoTheme.setTheme updates uncontrolled global provider', async () => {
    const { container } = render(DodoProvider, {
      props: {
        global: true,
        defaultTheme: 'light',
      },
    });

    dodoTheme.setTheme('dark');

    await waitFor(() => {
      const wrapper = container.querySelector('.dodo-ui-DodoProvider');
      expect(wrapper?.getAttribute('data-theme')).toBe('dark');
      expect(dodoTheme.theme).toBe('dark');
    });
  });
});
