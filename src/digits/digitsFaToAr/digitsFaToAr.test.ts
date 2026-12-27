import { expect, it } from 'vitest';
import { digitsArToEn } from '../autoConvertDigitsToEN/digitsArToEn.js';
import { digitsArToFa } from '../digitsArToFa/digitsArToFa.js';
import { digitsEnToFa } from '../digitsEnToFa/digitsEnToFa.js';
import { digitsFaToEn } from '../digitsFaToEn/digitsFaToEn.js';
import { digitsFaToAr } from './digitsFaToAr.js';

it('digitsFaToAr', () => {
  expect(digitsFaToAr('۰۱۲۳۴۵۶۷۸۹')).toEqual('٠١٢٣٤٥٦٧٨٩');
  expect(digitsFaToAr('۱۷۸۲۳۴۰۵۶۹')).toEqual('١٧٨٢٣٤٠٥٦٩');
  expect(digitsFaToAr('۷۸٤۲۳٤۴')).toEqual('٧٨٤٢٣٤٤');
  expect(digitsFaToAr('٤٤٤444۴۴۴')).toEqual('٤٤٤444٤٤٤');
});

it('rejects anything but a string', () => {
  for (const value of [undefined, null, 12])
    expect(() => digitsFaToAr(value as unknown as string)).toThrow(
      new TypeError('Kit: digitsFaToAr - The input must be string'),
    );
});

it('chains with the other converters', () => {
  expect(digitsFaToEn(digitsArToFa('٤٤٤444۴۴۴'))).toBe('444444444');
  expect(digitsFaToEn(digitsArToFa('٠١٢٣٤٥٦٧٨٩'))).toBe('0123456789');
  expect(digitsEnToFa(digitsArToEn('٠١٢٣٤٥٦٧٨٩'))).toBe('۰۱۲۳۴۵۶۷۸۹');
  expect(digitsEnToFa(digitsArToEn('Text ٠١٢٣٤٥٦٧٨٩'))).toBe('Text ۰۱۲۳۴۵۶۷۸۹');
});
