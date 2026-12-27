import { isNumber, isString } from '../../_internal/typeGuards.js';
import { arNums, enDigitsRegex } from '../constants.js';
import type { DigitsConverter } from '../types.js';

/**
 * Replace Latin digits with Arabic-Indic digits. Pass a string to preserve leading zeroes.
 *
 * @category Digits
 * @param value - Text or a number containing ASCII digits.
 * @returns A string with every other character preserved.
 * @throws TypeError if the input is neither a string nor a number.
 * @example
 * ```ts
 * digitsEnToAr(123456) // '١٢٣٤٥٦'
 * ```
 */
export const digitsEnToAr: DigitsConverter<string | number> = (value) => {
  if (!isString(value) && !isNumber(value))
    throw TypeError('Kit: digitsEnToAr - The input must be number or string');

  return String(value).replace(enDigitsRegex, (char) => `${arNums[Number(char)]}`);
};
