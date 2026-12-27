import { expect, it } from 'vitest';
import { isValidNationalIdFormat } from './isValidNationalIdFormat.js';

it.each([
  ['1234567890', true],
  ['123456789', false],
  ['12345678901', false],
  ['۱۲۳۴۵۶۷۸۹۰', false],
  ['123456789a', false],
])('checks %s', (id, valid) => {
  expect(isValidNationalIdFormat(id)).toBe(valid);
});
