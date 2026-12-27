import { expect, it } from 'vitest';
import { createSlug } from './createSlug.js';

it('uses the given separator', () => {
  expect(createSlug('سلام دنیا')).toBe('سلام-دنیا');
  expect(createSlug('سلام دنیا', '_')).toBe('سلام_دنیا');
  expect(() => createSlug('')).toThrow('slugify: Input must be a non-empty string');
});
