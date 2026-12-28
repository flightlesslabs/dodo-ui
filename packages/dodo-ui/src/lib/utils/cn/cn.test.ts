import { describe, expect, it } from 'vitest';
import { cn } from './cn.js';

describe('cn', () => {
  it('joins class names with spaces', () => {
    expect(cn('dodo-ui-Button', 'size--md', 'variant--solid')).toBe(
      'dodo-ui-Button size--md variant--solid',
    );
  });

  it('omits falsy values', () => {
    expect(cn('dodo-ui-Button', false, null, undefined, 'compact')).toBe('dodo-ui-Button compact');
  });

  it('returns an empty string when no valid classes are provided', () => {
    expect(cn(false, null, undefined)).toBe('');
  });
});
