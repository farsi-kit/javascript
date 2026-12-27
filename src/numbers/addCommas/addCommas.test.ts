import { describe, expect, it } from 'vitest';
import { addCommas } from './addCommas.js';

describe('AddCommas', () => {
  it('Add and remove commas', () => {
    expect(addCommas(30000000)).toEqual('30,000,000');
    expect(addCommas('30000000')).toEqual('30,000,000');
    expect(addCommas('30,000,000')).toEqual('30,000,000');
    expect(addCommas('۳۰۰۰۰۰۰۰')).toEqual('30,000,000');

    // float numbers
    expect(addCommas('30,000,000.02')).toEqual('30,000,000.02');
    expect(addCommas('12500.9')).toEqual('12,500.9');
    expect(addCommas(12500.9)).toEqual('12,500.9');
    expect(addCommas('51000.123456789')).toEqual('51,000.123456789');

    expect(addCommas(300)).toEqual('300');
    expect(addCommas(3000)).toBeTypeOf('string');
  });

  it('Add falsy value', () => {
    expect(addCommas(0)).toEqual('0');
    // @ts-expect-error Exercise invalid JavaScript input.
    expect(addCommas()).toEqual('');
    // @ts-expect-error Exercise invalid JavaScript input.
    expect(addCommas(undefined)).toEqual('');
  });
});

it.each([
  ['۱۲۳۴۵۶', '123,456'],
  ['-12345.60', '-12,345.60'],
  ['12a', ''],
  ['1,200', '1,200'],
])('formats %s without losing decimal precision', (value, result) => {
  expect(addCommas(value)).toBe(result);
});
