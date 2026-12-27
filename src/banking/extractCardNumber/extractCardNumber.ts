import { isString } from '../../_internal/typeGuards.js';
import { quickCardNumberCheck } from '../quickCardNumberCheck/quickCardNumberCheck.js';
import { removeDuplicateCardNumbers } from '../removeDuplicateCardNumbers/removeDuplicateCardNumbers.js';
import { sortCardNumbersByPosition } from '../sortCardNumbersByPosition/sortCardNumbersByPosition.js';
import { performanceThresholds } from './constants.js';
import { extractFromLargeText } from './extractFromLargeText.js';
import { extractFromText } from './extractFromText.js';
import type {
  ExtractCardNumber,
  ExtractCardNumberBase,
  ExtractCardNumberComplete,
  ExtractCardNumberOptions,
  ExtractCardNumberOptionsWithBank,
  ExtractCardNumberOptionsWithContext,
  ExtractCardNumberOptionsWithoutBank,
  ExtractCardNumberOptionsWithoutValidation,
  ExtractCardNumberOptionsWithValidation,
  ExtractCardNumberWithBank,
  ExtractCardNumberWithContext,
  ExtractCardNumberWithValidation,
} from './types.js';

/**
 * Extract 16-digit card numbers from text.
 *
 * Latin, Persian and Arabic-Indic digits are supported, with optional separators. Without options,
 * only numbers that pass verifyCardNumber are returned.
 *
 * @category Banking
 * @param str - Source text.
 * @param options - Validation, bank detection, masking, context and limit settings.
 * @returns Unique results in the order they appear, or an empty array.
 * @example
 * ```ts
 * extractCardNumber('Card: ۶۰۳۷-۷۰۱۶-۸۹۰۹-۵۴۴۳')[0].pure // '6037701689095443'
 * ```
 */
export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptionsWithValidation & ExtractCardNumberOptionsWithBank,
): ExtractCardNumberComplete[];

export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptionsWithValidation & ExtractCardNumberOptionsWithoutBank,
): ExtractCardNumberWithValidation[];

export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptionsWithoutValidation & ExtractCardNumberOptionsWithBank,
): ExtractCardNumberWithBank[];

export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptionsWithoutValidation & ExtractCardNumberOptionsWithoutBank,
): ExtractCardNumberBase[];

export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptionsWithContext &
    ExtractCardNumberOptionsWithoutValidation &
    ExtractCardNumberOptionsWithoutBank,
): ExtractCardNumberWithContext[];

export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptionsWithContext &
    ExtractCardNumberOptionsWithValidation &
    ExtractCardNumberOptionsWithoutBank,
): ExtractCardNumberWithValidation[];

export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptionsWithContext &
    ExtractCardNumberOptionsWithoutValidation &
    ExtractCardNumberOptionsWithBank,
): ExtractCardNumberWithBank[];

export function extractCardNumber(
  str: string,
  options?: ExtractCardNumberOptions,
): ExtractCardNumber[];

export function extractCardNumber(
  str: string,
  options: ExtractCardNumberOptions = {
    checkValidation: true,
    detectBankNumber: false,
    filterValidCardNumbers: true,
  },
): ExtractCardNumber[] {
  if (!str || !isString(str)) {
    return [];
  }

  if (!quickCardNumberCheck(str)) {
    return [];
  }

  const textLength = str.length;
  const shouldOptimize =
    options.optimizeForLargeText ?? textLength > performanceThresholds.MEDIUM_TEXT;

  let results: ExtractCardNumber[];

  if (shouldOptimize && textLength > performanceThresholds.LARGE_TEXT) {
    results = extractFromLargeText(str, options);
  } else {
    results = extractFromText(str, options);
  }

  if (results.length > 0) {
    results = removeDuplicateCardNumbers(results);

    results = sortCardNumbersByPosition(results);

    if (options.maxResults && results.length > options.maxResults) {
      results = results.slice(0, options.maxResults);
    }
  }

  return results;
}
