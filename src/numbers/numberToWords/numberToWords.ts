import { KitTypeError } from '../../_internal/errors.js';
import { isNumber, isString } from '../../_internal/typeGuards.js';
import { addOrdinalSuffix } from './addOrdinalSuffix.js';
import { JOINERS, PERSIAN_NUMBERS_IN_WORD_MAPPINGS, PREFIXES } from './constants.js';
import { removeCommas } from './removeCommas.js';
import type { NumberToWordsOptions } from './types.js';

/**
 * Spell a safe integer in Persian. Check the returned value before displaying it.
 *
 * @category Numbers
 * @param numberValue - A number or numeric string, optionally containing ASCII commas.
 * @param options - Set ordinal to true for an ordinal ending.
 * @returns Persian words or a KitTypeError value for invalid input. Empty text converts to zero.
 * @example
 * ```ts
 * numberToWords('1,003', { ordinal: true }) // 'یک هزار و سوم'
 * ```
 */
export function numberToWords(
  numberValue: number | string,
  options?: NumberToWordsOptions,
): string | KitTypeError {
  const normalizedNumber = normalizeInput(numberValue);
  if (normalizedNumber instanceof KitTypeError) {
    return normalizedNumber;
  }

  const isOrdinal = options?.ordinal ?? false;

  if (normalizedNumber === 0) {
    return 'صفر';
  }

  const absoluteNumber = Math.abs(normalizedNumber);
  const persianWords = convertNumberToWords(absoluteNumber);

  const finalWords = normalizedNumber < 0 ? addNegativePrefix(persianWords) : persianWords;

  return isOrdinal ? addOrdinalSuffix(finalWords) : finalWords;
}

/** Remove commas, then return a safe integer or the archived error value. */
function normalizeInput(input: number | string): number | KitTypeError {
  if (!isString(input) && !isNumber(input)) {
    return createValidationError('Input must be a number or string');
  }

  if (isString(input)) {
    const cleanedInput = removeCommas(input);
    const parsedNumber = Number(cleanedInput);

    if (!Number.isSafeInteger(parsedNumber)) {
      return createValidationError('String input must represent a safe integer');
    }

    return parsedNumber;
  }

  if (!Number.isSafeInteger(input)) {
    return createValidationError('Number input must be a safe integer');
  }

  return input;
}

/** Construct a returned validation error with the original subject and message. */
function createValidationError(message: string): KitTypeError {
  return new KitTypeError('numberToWords', message);
}

/** Dispatch positive integers by group size. */
function convertNumberToWords(num: number): string {
  if (num <= 999) {
    return transformSimpleNumber(num);
  }

  return transformLargeNumber(num);
}

/** Spell a single group of up to three digits. */
function transformSimpleNumber(num: number): string {
  if (num === 0) return '';

  if (num <= 9) {
    return getWordFromList(num);
  }

  if (num >= 11 && num <= 19) {
    return getWordFromList(num);
  }

  const remainder = num <= 99 ? num % 10 : num % 100;

  if (remainder === 0) {
    return getWordFromList(num);
  }

  const baseNumber = num - remainder;
  const baseWord = getWordFromList(baseNumber);
  const remainderWord = transformSimpleNumber(remainder);

  return `${baseWord} و ${remainderWord}`;
}

/** Spell nonzero thousands groups from most to least significant. */
function transformLargeNumber(num: number): string {
  // Use a fixed locale for ASCII digits and predictable group separators.
  const digitGroups = num.toLocaleString('en-US').split(',');

  const wordGroups = digitGroups
    .map((digitGroup, index) => {
      const groupValue = parseInt(digitGroup, 10);

      if (groupValue === 0) {
        return '';
      }

      const groupWords = transformSimpleNumber(groupValue);

      const scaleExponent = (digitGroups.length - index - 1) * 3;
      const scaleUnit = getScaleUnit(scaleExponent);

      return scaleUnit ? `${groupWords} ${scaleUnit}` : groupWords;
    })
    .filter((group) => group.length > 0);
  return wordGroups.join(JOINERS[1]).trim();
}

/** Look up an exact numeral or scale, falling back to an empty string. */
function getWordFromList(num: number): string {
  return PERSIAN_NUMBERS_IN_WORD_MAPPINGS.get(num) || '';
}

/** Return the scale word for a group given its decimal exponent. */
function getScaleUnit(numberOfZeros: number): string {
  if (numberOfZeros === 0) {
    return '';
  }

  const scaleNumber = parseInt(`1${'0'.repeat(numberOfZeros)}`, 10);

  return getWordFromList(scaleNumber);
}

/** Attach the original Persian minus sign word. */
function addNegativePrefix(words: string): string {
  return `${PREFIXES[0]} ${words}`;
}
