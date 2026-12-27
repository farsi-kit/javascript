import { expect, it } from 'vitest';
import { hasArabic } from './hasArabic.js';

it('finds Arabic-only letters in mixed text', () => {
  expect(hasArabic('hello علي')).toBe(true);
  expect(hasArabic('سلام دنیا')).toBe(false);
  expect(hasArabic('Lorem Ipsum')).toBe(false);
  expect(hasArabic('')).toBe(false);
});

it('returns the same result on repeated calls', () => {
  expect([1, 2, 3, 4].map(() => hasArabic('علي'))).toEqual([true, true, true, true]);
});
