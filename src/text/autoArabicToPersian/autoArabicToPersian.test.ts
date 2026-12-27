import { expect, it } from 'vitest';
import { autoArabicToPersian } from './autoArabicToPersian.js';

it('converts text only when an Arabic letter is detected', () => {
  expect(autoArabicToPersian('علي كتاب')).toBe('علی کتاب');
  expect(autoArabicToPersian('سلام')).toBe('سلام');
  expect(autoArabicToPersian('Text')).toBe('Text');
  expect(autoArabicToPersian('')).toBe('');
});

it('converts the same text on repeated calls', () => {
  expect([1, 2, 3].map(() => autoArabicToPersian('علي'))).toEqual(['علی', 'علی', 'علی']);
});
