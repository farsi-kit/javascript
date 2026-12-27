import { isString } from '../../_internal/typeGuards.js';
import { autoConvertDigitsToEN } from '../../digits/autoConvertDigitsToEN/autoConvertDigitsToEN.js';
import { autoArabicToPersian } from '../../text/autoArabicToPersian/autoArabicToPersian.js';
import { wordsToNumber } from '../wordsToNumber/wordsToNumber.js';
import { COLLOQUIAL_MULTIPLIERS, CURRENCY_MULTIPLIERS } from './constants.js';
import { detectCurrency } from './detectCurrency.js';
import { removeCurrencyUnits } from './removeCurrencyUnits.js';
import type { MoneyWordsToNumberOptions } from './types.js';

/**
 * Convert a Persian amount in words to a number.
 *
 * Spoken amounts are the default, so یک تومن means 1000 tomans. Set formal to read them literally.
 *
 * @category Numbers
 * @param moneyWords - An amount with an optional currency.
 * @param options - Reading mode, currencies and input correction settings.
 * @returns The amount in the target currency, or 0 if there is no number.
 * @example
 * ```ts
 * moneyWordsToNumber('صد تومن') // 100000
 * moneyWordsToNumber('صد تومان', { formal: true, to: 'rial' }) // 1000
 * ```
 */
export function moneyWordsToNumber(
  moneyWords: string,
  options: MoneyWordsToNumberOptions = {},
): number {
  const {
    formal = false,
    from,
    to,
    fuzzy = false,
    autoConvertDigitsToEn = true,
    autoConvertArabicCharsToPersian = true,
  } = options;

  if (!isString(moneyWords)) {
    return 0;
  }

  let normalizedText = moneyWords.trim();

  normalizedText = normalizedText.replace(/\s+/g, ' ');

  normalizedText = normalizedText
    .replace(/پنج\s+صد/g, 'پانصد')
    .replace(/سه\s+صد/g, 'سیصد')
    .replace(/چهار\s+صد/g, 'چهارصد')
    .replace(/شش\s+صد/g, 'ششصد')
    .replace(/شیش\s+صد/g, 'ششصد')
    .replace(/هفت\s+صد/g, 'هفتصد')
    .replace(/هشت\s+صد/g, 'هشتصد')
    .replace(/نه\s+صد/g, 'نهصد');

  if (autoConvertArabicCharsToPersian) {
    normalizedText = autoArabicToPersian(normalizedText);
  }

  if (autoConvertDigitsToEn) {
    normalizedText = autoConvertDigitsToEN(normalizedText);
  }

  const detectedCurrency = from ?? detectCurrency(normalizedText);

  const numberWords = removeCurrencyUnits(normalizedText);

  if (!numberWords) {
    return 0;
  }

  // The guard above rules out the empty string, and no formatting is requested.
  let numericValue = wordsToNumber(numberWords, {
    fuzzy,
    autoConvertDigitsToEn,
    autoConvertArabicCharsToPersian,
  }) as number;

  // Amounts from 1000 already include a magnitude word.
  if (!formal && numericValue < 1000) {
    numericValue *= COLLOQUIAL_MULTIPLIERS.REGULAR;
  }

  if (detectedCurrency && to && detectedCurrency !== to) {
    if (detectedCurrency === 'toman' && to === 'rial') {
      numericValue *= CURRENCY_MULTIPLIERS.TOMAN_TO_RIAL;
    } else if (detectedCurrency === 'rial' && to === 'toman') {
      numericValue *= CURRENCY_MULTIPLIERS.RIAL_TO_TOMAN;
    }
  }

  return numericValue;
}
