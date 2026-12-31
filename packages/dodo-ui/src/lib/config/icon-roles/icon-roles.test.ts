import { describe, expect, it } from 'vitest';
import { defaultIconRoles, resolveIconRole } from './icon-roles.js';

describe('resolveIconRole', () => {
  it('resolves a line icon by default', () => {
    expect(resolveIconRole('close', defaultIconRoles, 'line')).toBe('ph:x-bold');
  });

  it('resolves requested style when available', () => {
    expect(resolveIconRole('close', defaultIconRoles, 'solid')).toBe('ph:x-bold');
  });

  it('falls back to line when requested style is missing', () => {
    expect(resolveIconRole('spinner', { spinner: { line: 'ph:spinner' } }, 'duotone')).toBe(
      'ph:spinner',
    );
  });

  it('returns undefined for unknown roles', () => {
    expect(resolveIconRole('unknown', defaultIconRoles, 'line')).toBeUndefined();
  });
});
