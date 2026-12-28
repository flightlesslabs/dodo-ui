import { describe, expect, it } from 'vitest';
import { dodoTheme } from './dodo-theme.svelte.js';

describe('dodoTheme store', () => {
  it('has expected defaults', () => {
    expect(dodoTheme.theme).toBe('auto');
    expect(dodoTheme.resolvedTheme).toBe('light');
    expect(dodoTheme.density).toBe('comfortable');
    expect(dodoTheme.iconStyle).toBe('line');
  });

  it('updates values through explicit actions', () => {
    dodoTheme.setTheme('dark');
    dodoTheme.setResolvedTheme('dark');
    dodoTheme.setDensity('compact');
    dodoTheme.setIconStyle('solid');

    expect(dodoTheme.theme).toBe('dark');
    expect(dodoTheme.resolvedTheme).toBe('dark');
    expect(dodoTheme.density).toBe('compact');
    expect(dodoTheme.iconStyle).toBe('solid');

    // reset for other tests
    dodoTheme.setTheme('auto');
    dodoTheme.setResolvedTheme('light');
    dodoTheme.setDensity('comfortable');
    dodoTheme.setIconStyle('line');
  });
});
