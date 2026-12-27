import { expect, it } from 'vitest';
import { checkFormatDateTime } from './checkFormatDateTime.js';

it.each([
  ['1400/03/18 12:22:14', true],
  ['1400/03/18 12:2:4', true],
  ['1400/99/99 99:99:99', true],
  ['1400/03/18 12:22', false],
  ['1400/03/18 12:2:455', false],
  ['1400-03-18 12:2:45', false],
  ['۱۴۰۰/۰۳/۱۸ ۱۲:۲۲:۱۴', false],
])('checks %s', (datetime, valid) => {
  expect(checkFormatDateTime(datetime)).toBe(valid);
});
