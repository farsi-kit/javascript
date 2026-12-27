import { expect, it } from 'vitest';
import { digitsFaToEn } from './digitsFaToEn.js';

it('digitsFaToEn', () => {
  expect(digitsFaToEn('123۴۵۶')).toEqual('123456');
  expect(digitsFaToEn('۸۹123۴۵')).toEqual('8912345');
  expect(digitsFaToEn('۰۱۲۳۴۵۶۷۸۹')).toEqual('0123456789');
  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => digitsFaToEn()).toThrow('Kit: digitsFaToEn - The input must be string');
});

it('keeps leading zeroes and separators', () => {
  expect(digitsFaToEn('۰۰۱-۲')).toBe('001-2');
});
