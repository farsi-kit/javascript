import { expect, it } from 'vitest';
import { removeOrdinalSuffix } from './removeOrdinalSuffix.js';

it('Remove ordinal suffix', () => {
  expect(removeOrdinalSuffix('چهل و سوم')).toEqual('چهل و سه');
  expect(removeOrdinalSuffix('چهل و پنجم')).toEqual('چهل و پنج');
  expect(removeOrdinalSuffix('سی اُم')).toEqual('سی');
  // @ts-expect-error Exercise invalid JavaScript input.
  expect(removeOrdinalSuffix()).toBeUndefined();
});

it.each([
  ['سه هزارم', 'سه هزار'],
  ['سه هزارمین', 'سه هزار'],
  ['چهاردهمین', 'چهارده'],
  ['سیزدهم', 'سیزده'],
  ['بیستم', 'بیست'],
  ['صدم', 'صد'],
  ['یکم', 'یک'],
  ['سلام', 'سل'],
  ['قلم', 'قل'],
  ['', ''],
])('converts %j to %j', (word, result) => {
  expect(removeOrdinalSuffix(word)).toBe(result);
});
