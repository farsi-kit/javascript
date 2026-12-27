import { expect, it } from 'vitest';
import { digitsArToFa } from './digitsArToFa.js';

it('digitsArToFa', () => {
  expect(digitsArToFa('٠١٢٣٤٥٦٧٨٩')).toEqual('۰۱۲۳۴۵۶۷۸۹');
  expect(digitsArToFa('۸۹123۴۵')).toEqual('۸۹123۴۵');
  // @ts-expect-error Exercise invalid JavaScript input.
  expect(() => digitsArToFa()).toThrow('Kit: digitsArToFa - The input must be string');
  expect(digitsArToFa('')).toEqual('');
  expect(digitsArToFa('Text ٠١٢٣٤٥٦٧٨٩')).toEqual('Text ۰۱۲۳۴۵۶۷۸۹');
});

it('converts only the Arabic part of mixed input', () => {
  expect(digitsArToFa('۹٨7')).toBe('۹۸7');
});
