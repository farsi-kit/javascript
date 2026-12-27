import { describe, expect, it } from 'vitest';
import * as kit from './index.js';

// Deliberately test JavaScript callers whose arguments bypass TypeScript.
type Utility = {
  [Key in keyof typeof kit]: (typeof kit)[Key] extends (...args: never) => unknown ? Key : never;
}[keyof typeof kit];
function invoke(name: Utility, ...args: unknown[]) {
  // biome-ignore lint/performance/noDynamicNamespaceImportAccess: This test covers the entire public API.
  return Reflect.apply(kit[name], undefined, args);
}
describe.each([null, undefined])('missing input %s', (missing) => {
  it.each(['digitsEnToFa', 'digitsFaToEn', 'digitsArToFa'] as const)(
    '%s throws its original TypeError',
    (name) => {
      const suffix = name === 'digitsEnToFa' ? ' or number' : '';
      expect(() => invoke(name, missing)).toThrow(
        new TypeError(`Kit: ${name} - The input must be string${suffix}`),
      );
    },
  );
  it('preserves the missing value only in automatic digit conversion', () => {
    expect(invoke('autoConvertDigitsToEN', missing)).toBe(missing);
    for (const name of ['normalizeText', 'toPersianChars', 'addCommas'] as const)
      expect(invoke(name, missing)).toBe('');
  });
  it('returns an error value for spelling numbers', () => {
    const result = invoke('numberToWords', missing);
    expect(result).toBeInstanceOf(TypeError);
    expect(result).toMatchObject({
      name: 'KitTypeError',
      subject: 'numberToWords',
      message: 'Input must be a number or string',
    });
  });
  it('distinguishes all four phone results', () => {
    expect(invoke('getPhoneNumberPrefix', missing)).toBe('');
    expect(invoke('isPhoneNumberValid', missing)).toBe(false);
    expect(invoke('phoneNumberDetail', missing)).toBeNull();
    expect(() => invoke('phoneNumberNormalizer', missing, '+98')).toThrow(
      new Error('phone number is not valid'),
    );
  });
  it('distinguishes the archived validator from Muchat helpers', () => {
    expect(invoke('verifyCardNumber', missing)).toBeUndefined();
    expect(() => invoke('cardDigits', missing)).toThrow(TypeError);
    expect(() => invoke('resolveCardBank', missing)).toThrow(TypeError);
    expect(() => invoke('bankTitle', missing, 'fa')).toThrow(TypeError);
  });
});
it('keeps empty strings distinct from missing values', () => {
  expect(kit.digitsEnToFa('')).toBe('');
  expect(kit.numberToWords('')).toBe('صفر');
  expect(kit.numberToWords('1.5')).toBeInstanceOf(TypeError);
  expect(kit.verifyCardNumber('')).toBeUndefined();
  expect(kit.resolveCardBank('')).toBeNull();
  expect(() => kit.phoneNumberNormalizer('', '0')).toThrow('phone number is not valid');
});
it('does not coerce numeric JS arguments into accepted strings', () => {
  for (const name of [
    'autoConvertDigitsToEN',
    'digitsArToFa',
    'digitsFaToEn',
    'toPersianChars',
    'normalizeText',
    'getPhoneNumberPrefix',
    'phoneNumberDetail',
    'isPhoneNumberValid',
    'phoneNumberNormalizer',
  ] as const)
    expect(() => invoke(name, 9120000000)).toThrow(TypeError);
  expect(invoke('autoConvertDigitsToEN', 0)).toBe(0);
  expect(kit.digitsEnToFa(0)).toBe('۰');
});

describe.each([
  { label: 'empty object', value: {} },
  { label: 'empty array', value: [] },
  { label: 'single item array', value: [1] },
])('JavaScript input: $label', ({ value }) => {
  it.each([
    'digitsEnToFa',
    'digitsFaToEn',
    'digitsArToFa',
    'autoConvertDigitsToEN',
    'toPersianChars',
    'normalizeText',
    'cardDigits',
    'resolveCardBank',
  ] as const)('%s throws TypeError', (name) => {
    expect(() => invoke(name, value)).toThrow(TypeError);
  });
  it('distinguishes a returned error from a blank formatted number', () => {
    expect(invoke('addCommas', value)).toBe('');
    const error = invoke('numberToWords', value);
    expect(error).toBeInstanceOf(TypeError);
    expect(error).toMatchObject({
      subject: 'numberToWords',
      message: 'Input must be a number or string',
    });
  });
  it('rejects unrecognized phone syntax with the original per-function behavior', () => {
    expect(invoke('isPhoneNumberValid', value)).toBe(false);
    expect(invoke('getPhoneNumberPrefix', value)).toBe('');
    expect(invoke('phoneNumberDetail', value)).toBeNull();
    for (const token of ['0', '+98']) {
      expect(() => invoke('phoneNumberNormalizer', value, token)).toThrow(
        new Error('phone number is not valid'),
      );
    }
  });
  it('distinguishes missing bank properties from invalid card numbers', () => {
    for (const locale of ['fa', 'en']) expect(invoke('bankTitle', value, locale)).toBeUndefined();
    expect(invoke('verifyCardNumber', value)).toBe(false);
  });
});

it.each([
  'getPhoneNumberPrefix',
  'isPhoneNumberValid',
  'phoneNumberDetail',
  'phoneNumberNormalizer',
] as const)('%s throws when an array coerces to a syntactically valid phone number', (name) => {
  // The format check stringifies the array but prefix extraction calls replace on the original input.
  expect(() => invoke(name, ['09120000000'], '+98')).toThrow(TypeError);
});
