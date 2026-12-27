import { expect, it } from 'vitest';
import { getTimeNow } from './getTimeNow.js';

it('converts the clock time of the time zone', () => {
  const date = new Date('2023-09-06T09:38:20.500Z');
  expect(getTimeNow('Asia/Tehran', date)).toBe(new Date(2023, 8, 6, 13, 8, 20).getTime());
  expect(getTimeNow('UTC', date)).toBe(new Date(2023, 8, 6, 9, 38, 20).getTime());
});

it('uses Tehran by default', () => {
  const date = new Date('2023-09-06T09:38:20Z');
  expect(getTimeNow(undefined, date)).toBe(getTimeNow('Asia/Tehran', date));
});
