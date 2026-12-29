import { describe, expect, it } from 'vitest';
import { createDodoOverrideTokens } from './create-dodo-overrides.js';

const scale = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] as const;

describe('createDodoOverrideTokens', () => {
  it('maps a color scale to palette and semantic vars', () => {
    const tokens = createDodoOverrideTokens({ colors: { primary: scale } }, 'light');
    expect(tokens['--dodo-ui-color-palette-primary-1']).toBe('1');
    expect(tokens['--dodo-ui-color-palette-primary-9']).toBe('9');
    expect(tokens['--dodo-ui-color-primary-solid']).toBe('var(--dodo-ui-color-palette-primary-9)');
  });

  it('maps neutral to gray palette name', () => {
    const tokens = createDodoOverrideTokens({ colors: { neutral: scale } }, 'dark');
    expect(tokens['--dodo-ui-color-palette-gray-9']).toBe('9');
    expect(tokens['--dodo-ui-color-neutral-solid']).toBe('var(--dodo-ui-color-palette-gray-9)');
  });

  it('includes radius/font/cornerShape and lets raw tokens win', () => {
    const tokens = createDodoOverrideTokens(
      {
        radius: { md: '0.75rem' },
        font: { primary: 'Inter' },
        cornerShape: 'squircle',
        tokens: { '--dodo-ui-radius-md': '1rem' },
      },
      'light',
    );
    expect(tokens['--dodo-ui-font-primary']).toBe('Inter');
    expect(tokens['--dodo-ui-corner-shape']).toBe('squircle');
    expect(tokens['--dodo-ui-radius-md']).toBe('1rem');
  });
});
