import { expect, it } from 'vitest';
import { removeCommas } from './removeCommas.js';

it('returns a number without commas', () => {
  expect(removeCommas('30,000,000')).toBe(30000000);
  expect(removeCommas('300')).toBe(300);
  expect(removeCommas('1, 200.5')).toBe(1200.5);
  expect(removeCommas('')).toBe(0);
  expect(removeCommas('abc')).toBeNaN();
});

it('rejects anything but a string', () => {
  for (const value of [300, undefined])
    expect(() => removeCommas(value as unknown as string)).toThrow(
      new TypeError('Kit: removeCommas - The input must be string'),
    );
});
