import { expect, it } from 'vitest';
import { convertToTimeStamp } from './convertToTimeStamp.js';
import { jalaliToGregorian } from './jalaliToGregorian.js';

it.each([
  [
    [1402, 6, 15],
    [2023, 9, 6],
  ],
  [
    [1403, 1, 1],
    [2024, 3, 20],
  ],
  [
    [1403, 12, 30],
    [2025, 3, 20],
  ],
  [
    [1404, 1, 1],
    [2025, 3, 21],
  ],
  [
    [1357, 11, 22],
    [1979, 2, 11],
  ],
] as const)('converts Jalali date %j', ([year, month, day], gregorian) => {
  expect(jalaliToGregorian(year, month, day)).toEqual(gregorian);
});

it('interprets the clock time in the runtime time zone', () => {
  expect(convertToTimeStamp('۱۴۰۲/۰۶/۱۵ ۱۳:۰۵:۲۰')).toBe(new Date(2023, 8, 6, 13, 5, 20).getTime());
});

it('rejects an incomplete date', () => {
  expect(() => convertToTimeStamp('1402/06/15')).toThrow(
    new TypeError('Kit: convertToTimeStamp - The input format must be yyyy/mm/dd hh:mm:ss'),
  );
});
