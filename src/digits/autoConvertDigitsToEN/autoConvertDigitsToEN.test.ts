import { expect, it } from 'vitest';
import { autoConvertDigitsToEN } from './autoConvertDigitsToEN.js';

it.each([
  ['۰۹١2-٣٤', '0912-34'],
  ['', ''],
  ['abc 😊', 'abc 😊'],
  ['٠١٢٣۴۵۶۷۸۹', '0123456789'],
])('converts %s to ASCII digits', (input, output) => {
  expect(autoConvertDigitsToEN(input)).toBe(output);
});
