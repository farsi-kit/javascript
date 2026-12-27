import { expect, it } from 'vitest';
import { addOrdinalSuffix } from './addOrdinalSuffix.js';

it('adds the ordinal ending', () => {
  expect(addOrdinalSuffix('چهل و سه')).toEqual('چهل و سوم');
  expect(addOrdinalSuffix('چهل و پنج')).toEqual('چهل و پنجم');
  expect(addOrdinalSuffix('سی')).toEqual('سی اُم');
});

it('rejects missing input', () => {
  expect(() => addOrdinalSuffix()).toThrow(
    new TypeError('Kit: addOrdinalSuffix - The input must be string'),
  );
});
