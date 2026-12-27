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
  });
});
it('does not coerce numeric JS arguments into accepted strings', () => {
  for (const name of ['autoConvertDigitsToEN', 'digitsArToFa', 'digitsFaToEn'] as const)
    expect(() => invoke(name, 9120000000)).toThrow(TypeError);
  expect(invoke('autoConvertDigitsToEN', 0)).toBe(0);
  expect(kit.digitsEnToFa(0)).toBe('۰');
});

describe.each([
  { label: 'empty object', value: {} },
  { label: 'empty array', value: [] },
  { label: 'single item array', value: [1] },
])('JavaScript input: $label', ({ value }) => {
  it.each(['digitsEnToFa', 'digitsFaToEn', 'digitsArToFa', 'autoConvertDigitsToEN'] as const)(
    '%s throws TypeError',
    (name) => {
      expect(() => invoke(name, value)).toThrow(TypeError);
    },
  );
});
