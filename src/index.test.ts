import { expect, it } from 'vitest';
import * as api from './index.js';

it('exposes only named exports at the package root', () => {
  expect(Object.keys(api)).not.toContain('default');
});

const names = Object.keys(api).sort() as (keyof typeof api)[];
// biome-ignore lint/performance/noDynamicNamespaceImportAccess: This test covers the entire public API.
const isUtility = (name: keyof typeof api) => typeof api[name] === 'function';

it('exports seven named digit converters', () => {
  expect(names.filter(isUtility)).toEqual([
    'autoConvertDigitsToEN',
    'digitsArToEn',
    'digitsArToFa',
    'digitsEnToAr',
    'digitsEnToFa',
    'digitsFaToAr',
    'digitsFaToEn',
  ]);
});

it('exports six digit constants', () => {
  expect(names.filter((name) => !isUtility(name))).toEqual([
    'arDigitsRegex',
    'arNums',
    'enDigitsRegex',
    'enNums',
    'faDigitsRegex',
    'faNums',
  ]);
});
