import { expect, it } from 'vitest';
import { digitsEnToAr } from './digitsEnToAr.js';

it('digitsEnToAr', () => {
  expect(digitsEnToAr(123456)).toEqual('١٢٣٤٥٦');
  expect(digitsEnToAr(1234567891)).toEqual('١٢٣٤٥٦٧٨٩١');
  expect(digitsEnToAr(0)).toEqual('٠');
  expect(digitsEnToAr('123٤٥٦')).toEqual('١٢٣٤٥٦');
  expect(digitsEnToAr('-007.5۶')).toEqual('-٠٠٧.٥۶');
});

it('rejects missing input', () => {
  const message = 'Kit: digitsEnToAr - The input must be number or string';
  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => digitsEnToAr()).toThrow(new TypeError(message));
  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => digitsEnToAr(null)).toThrow(new TypeError(message));
});
