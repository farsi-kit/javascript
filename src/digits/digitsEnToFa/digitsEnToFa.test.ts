import { expect, it } from 'vitest';
import { digitsEnToFa } from './digitsEnToFa.js';

it('digitsEnToFa', () => {
  expect(digitsEnToFa('123۴۵۶')).toEqual('۱۲۳۴۵۶');
  expect(digitsEnToFa(123)).toEqual('۱۲۳');
  expect(digitsEnToFa(1234567891)).toEqual('۱۲۳۴۵۶۷۸۹۱');
  expect(digitsEnToFa(0)).toEqual('۰');
  expect(digitsEnToFa('٤٥٦')).toEqual('٤٥٦');
  expect(digitsEnToFa('123۴۵۶')).toEqual('۱۲۳۴۵۶');
  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => digitsEnToFa()).toThrow('Kit: digitsEnToFa - The input must be string or number');

  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => digitsEnToFa(undefined)).toThrow(
    'Kit: digitsEnToFa - The input must be string or number',
  );
});

it('preserves the sign, decimal point and non-ASCII digits', () => {
  expect(digitsEnToFa('-1.2٣')).toBe('-۱.۲٣');
});
