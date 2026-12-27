import { autoConvertDigitsToEN } from '../../digits/autoConvertDigitsToEN/autoConvertDigitsToEN.js';
import { digitsEnToAr } from '../../digits/digitsEnToAr/digitsEnToAr.js';
import { digitsEnToFa } from '../../digits/digitsEnToFa/digitsEnToFa.js';
import { autoArabicToPersian } from '../../text/autoArabicToPersian/autoArabicToPersian.js';
import { addCommas } from '../addCommas/addCommas.js';
import { removeOrdinalSuffix } from '../removeOrdinalSuffix/removeOrdinalSuffix.js';
import { compute } from './compute.js';
import { fuzzy } from './fuzzy.js';
import { tokenize } from './tokenize.js';
import type { WordsToNumberOptions } from './types.js';

/**
 * Convert Persian number words to a number. Unknown words are ignored.
 *
 * @category Numbers
 * @param words - Number words, optionally mixed with digits and ordinal endings.
 * @param config - Output format and input correction settings.
 * @returns An empty string for empty input. Otherwise a number, or a string if commas or non-Latin digits are requested.
 * @example
 * ```ts
 * wordsToNumber('') // ''
 * wordsToNumber('منفی سه هزار') // -3000
 * wordsToNumber('دوازده هزار و بیست و دو', { digits: 'fa', addCommas: true }) // '۱۲,۰۲۲'
 * ```
 */
export function wordsToNumber(words: '', config?: WordsToNumberOptions): '';

export function wordsToNumber(
  words: string,
  config: WordsToNumberOptions & { addCommas: true },
): string;

export function wordsToNumber(
  words: string,
  config: WordsToNumberOptions & { digits: 'fa' | 'ar' },
): string;

// A string from a form can be empty, while a known non-empty literal always gives a number.
export function wordsToNumber<Words extends string>(
  words: Words,
  config?: WordsToNumberOptions & { digits?: 'en'; addCommas?: false },
): '' extends Words ? number | '' : number;

export function wordsToNumber(words: string, config?: WordsToNumberOptions): string | number;

export function wordsToNumber(words: string, config: WordsToNumberOptions = {}): string | number {
  if (!words) {
    return '';
  }

  if (config.autoConvertDigitsToEn) {
    words = autoConvertDigitsToEN(words);
  }

  if (config.autoConvertArabicCharsToPersian) {
    words = autoArabicToPersian(words);
  }

  const withoutOrdinal = removeOrdinalSuffix(words) ?? '';

  const finalText: string = config.fuzzy ? (fuzzy(withoutOrdinal) ?? '') : withoutOrdinal;

  const numericValue: number = compute(tokenize(finalText));

  const withCommas = config.addCommas ? addCommas(numericValue) : numericValue;

  let finalOutput: string | number;
  if (config.digits === 'fa') {
    finalOutput = digitsEnToFa(withCommas);
  } else if (config.digits === 'ar') {
    finalOutput = digitsEnToAr(withCommas);
  } else {
    finalOutput = withCommas;
  }

  return finalOutput;
}
