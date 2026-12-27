import { describe, expect, it } from 'vitest';
import { standardizeFaDateTime } from '../standardizeFaDateTime/standardizeFaDateTime.js';
import { timeAgo } from './timeAgo.js';

const second = 1000;
const minute = 60 * second;
const hour = 60 * minute;
const day = 24 * hour;
const now = new Date('2023-09-06T09:38:20Z');

/** Format a date relative to now in the Jalali calendar. */
function jalali(offset: number) {
  return standardizeFaDateTime(
    new Date(now.getTime() + offset).toLocaleString('fa-IR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Tehran',
    }),
  );
}

describe.each([
  [-1, 'قبل'],
  [1, 'بعد'],
])('direction %i', (sign, word) => {
  it.each([
    [10 * second, 'چند ثانیه'],
    [15 * second, '15 ثانیه'],
    [59 * second, '59 ثانیه'],
    [60 * second, '1 دقیقه'],
    [3 * minute, '3 دقیقه'],
    [18 * hour, '18 ساعت'],
    [5 * day, 'حدود 5 روز'],
    [7 * day, 'حدود 1 هفته'],
    [210 * day, 'حدود 7 ماه'],
    [420 * day, 'حدود 1 سال'],
  ])('describes a difference of %i ms', (offset, text) => {
    expect(timeAgo(jalali(sign * offset), now)).toBe(`${text} ${word}`);
  });
});

it('returns now for empty input and for the same time', () => {
  expect(timeAgo()).toBe('اکنون');
  expect(timeAgo('')).toBe('اکنون');
  expect(timeAgo(jalali(0), now)).toBe('اکنون');
});

it('compares with the given date and time zone', () => {
  expect(timeAgo(jalali(-3 * minute), new Date(now.getTime() - 2 * minute))).toBe('1 دقیقه قبل');
  expect(timeAgo('۱۴۰۲/۶/۱۵ ۹:۳۵:۲۰', now, 'UTC')).toBe('3 دقیقه قبل');
});

it('rejects other types and formats', () => {
  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => timeAgo(12)).toThrow(new TypeError('Kit: timeAgo - The input must be a string'));
  expect(() => timeAgo('1402-06-15')).toThrow(
    new TypeError('Kit: timeAgo - The input format must be yyyy/mm/dd hh:mm:ss'),
  );
});
