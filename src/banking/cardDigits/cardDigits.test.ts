import { expect, it } from 'vitest';
import { cardDigits } from './cardDigits.js';

it.each([
  ['۶۲١۹-۸۶\u200e ۱۸', '62198618'],
  ['\u200f۶۰۳۷', '6037'],
  ['a12', ''],
  ['', ''],
  ['1'.repeat(16), '1'.repeat(16)],
  ['1'.repeat(17), ''],
])('normalizes partial card input %s', (input, expected) => {
  expect(cardDigits(input)).toBe(expected);
});
