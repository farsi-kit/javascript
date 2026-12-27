import { isNumber, isString } from '../../_internal/typeGuards.js';
import { enDigitsRegex, faNums } from '../constants.js';
import type { DigitsConverter } from '../types.js';

/**
 * Replace Latin digits with Persian digits. Pass a string to preserve leading zeroes.
 *
 * @category Digits
 * @param value - Text or a number containing ASCII digits.
 * @returns A string with signs, decimal points and non-Latin digits preserved.
 * @throws TypeError if the input is neither a string nor a number.
 * @example
 * ```ts
 * digitsEnToFa('005.9') // '۰۰۵.۹'
 * ```
 */
export const digitsEnToFa: DigitsConverter<string | number> = (value) => {
  if (!isString(value) && !isNumber(value))
    throw TypeError('Kit: digitsEnToFa - The input must be string or number');

  return String(value).replace(enDigitsRegex, (char) => `${faNums[Number(char)]}`);
};
