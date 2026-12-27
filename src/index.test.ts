import { expect, it } from 'vitest';
import * as api from './index.js';

const names = Object.keys(api).sort() as (keyof typeof api)[];
// biome-ignore lint/performance/noDynamicNamespaceImportAccess: This test covers the entire public API.
const isUtility = (name: keyof typeof api) => typeof api[name] === 'function';

it('exports 41 named utilities and no default object', () => {
  expect(names.filter(isUtility)).toEqual([
    'addCommas',
    'addOrdinalSuffix',
    'analyzeText',
    'autoArabicToPersian',
    'autoConvertDigitsToEN',
    'cleanText',
    'createSlug',
    'digitsArToEn',
    'digitsArToFa',
    'digitsEnToAr',
    'digitsEnToFa',
    'digitsFaToAr',
    'digitsFaToEn',
    'getPhoneNumberPrefix',
    'getTextComplexity',
    'getTextKeywords',
    'getTextSentiment',
    'getTextSummary',
    'halfSpace',
    'hasArabic',
    'hasFarsi',
    'hasPersian',
    'isArabic',
    'isFarsi',
    'isPersian',
    'isPhoneNumberValid',
    'moneyWordsToNumber',
    'normalizeText',
    'numberToWords',
    'phoneNumberDetail',
    'phoneNumberNormalizer',
    'removeCommas',
    'removeOrdinalSuffix',
    'rialsWordsToNumber',
    'slugify',
    'slugifySimple',
    'slugifyWithNumbers',
    'toPersianChars',
    'tomansWordsToNumber',
    'urlFix',
    'wordsToNumber',
  ]);
});

it('exports 14 constants', () => {
  expect(names.filter((name) => !isUtility(name))).toEqual([
    'TRIM_REGEX',
    'arDigitsRegex',
    'arNums',
    'enDigitsRegex',
    'enNums',
    'faAlphabet',
    'faComplexText',
    'faDigitsRegex',
    'faMixedWithArabic',
    'faNumber',
    'faNums',
    'faOthers',
    'faShortVowels',
    'faText',
  ]);
});
