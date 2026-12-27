import { expect, it } from 'vitest';
import { isShebaValid } from './isShebaValid.js';
import { shebaIso7064Mod97 } from './shebaIso7064Mod97.js';

it.each([
  'IR820540102680020817909002',
  'IR550570022080013447370101',
  'ir820540102680020817909002',
  '820540102680020817909002',
])('accepts %s', (code) => {
  expect(isShebaValid(code)).toBe(true);
});

it.each([
  'IR01234567890123456789',
  'IR012345678901234567890123456789',
  'IR012345678901234567890123',
  '012345678901234567890123',
  'IR82054010268002081790900A',
  '',
])('rejects %j', (code) => {
  expect(isShebaValid(code)).toBe(false);
});

it.each([
  ['820540102680020817909002', 1],
  ['550570022080013447370101', 6],
  ['012345678901234567890123456789', 44],
  ['01234567890123456789', 10],
  ['012345678901234567890123', 19],
])('calculates the remainder of %s', (iban, remainder) => {
  expect(shebaIso7064Mod97(iban)).toBe(remainder);
});
