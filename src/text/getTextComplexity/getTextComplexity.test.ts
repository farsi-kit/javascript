import { expect, it } from 'vitest';
import { getTextComplexity } from './getTextComplexity.js';

it('labels complexity from sentence and word length', () => {
  expect(getTextComplexity('سلام')).toBe('ساده');
  expect(getTextComplexity('کلمه '.repeat(16))).toBe('متوسط');
  expect(getTextComplexity('کلمه '.repeat(21))).toBe('پیچیده');
});
