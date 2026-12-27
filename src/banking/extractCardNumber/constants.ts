import type { FuzzyMatchingConfig } from './types.js';

/** Latin, Persian and Arabic-Indic digits. */
const DIG = '0-9\\u06F0-\\u06F9\\u0660-\\u0669';

/** Separators allowed between digits. */
const SEP = '\\s_.\\*\\-';

/** Matches 16 digits with optional separators. */
export const cardNumberRegex: RegExp = new RegExp(`([${DIG}](?:[${SEP}]*[${DIG}]){15})`, 'gim');

/** Matches 16 digits between word boundaries. */
export const exactCardNumberRegex: RegExp = new RegExp(
  `\\b([${DIG}](?:[${SEP}]*[${DIG}]){15})\\b`,
  'g',
);

/** Digits and mask characters. */
const DIG_OR_MASK = '0-9\\u06F0-\\u06F9\\u0660-\\u0669*X#';

/** Matches 16 digits or mask characters with optional separators. */
export const fuzzyCardNumberRegex: RegExp = new RegExp(
  `([${DIG_OR_MASK}](?:[${SEP}]*[${DIG_OR_MASK}]){15})`,
  'gim',
);

/** Separators removed from a card number. */
export const acceptableKeywords: RegExp = /[\s\-_.*]/g;

/** Characters that hide a digit. */
export const maskedDigitPattern: RegExp = /[*X#]/g;

/** Allows up to four masked digits. */
export const defaultFuzzyConfig: FuzzyMatchingConfig = {
  allowMaskedDigits: true,
  maxMaskedDigits: 4,
  maskPattern: maskedDigitPattern,
};

/** Text lengths used to choose a processing strategy. */
export const performanceThresholds = {
  SMALL_TEXT: 1000,
  MEDIUM_TEXT: 10000,
  LARGE_TEXT: 100000,
  HUGE_TEXT: 1000000,
} as const;
