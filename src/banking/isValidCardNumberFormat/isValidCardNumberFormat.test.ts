import { expect, it } from 'vitest';
import { isValidCardNumberFormat } from './isValidCardNumberFormat.js';

it.each([
  ['6037-7016-8909-5443', true],
  ['1234567890123456', true],
  ['123456789012345', false],
  ['۶۰۳۷۷۰۱۶۸۹۰۹۵۴۴۳', false],
])('checks %s', (card, valid) => {
  expect(isValidCardNumberFormat(card)).toBe(valid);
});
