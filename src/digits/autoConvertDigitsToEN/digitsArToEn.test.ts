import { expect, it } from 'vitest';
import { digitsArToEn } from './digitsArToEn.js';

it('digitsArToEn', () => {
  expect(digitsArToEn('٠١٢٣٤٥٦٧٨٩')).toEqual('0123456789');
  expect(digitsArToEn('89١٢٣4٥')).toEqual('8912345');
  expect(digitsArToEn('0123۴۵۶789')).toEqual('0123۴۵۶789');

  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => digitsArToEn()).toThrow('Kit: digitsArToEn - The input must be string');

  expect(digitsArToEn('Text ٠١٢٣٤٥٦٧٨٩')).toEqual('Text 0123456789');
});
