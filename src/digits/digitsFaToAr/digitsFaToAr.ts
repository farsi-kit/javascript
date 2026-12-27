import { isString } from '../../_internal/typeGuards.js';
import { arNums, faDigitsRegex, faNums } from '../constants.js';
import type { DigitsConverter } from '../types.js';

/**
 * Replace Persian digits with Arabic-Indic digits.
 *
 * @category Digits
 * @param value - Text containing Persian digits.
 * @returns A string with Latin digits and every other character preserved.
 * @throws TypeError if the input is not a string.
 * @example
 * ```ts
 * digitsFaToAr('۴۵۶') // '٤٥٦'
 * ```
 */
export const digitsFaToAr: DigitsConverter = (value) => {
  if (!isString(value)) throw TypeError('Kit: digitsFaToAr - The input must be string');

  return String(value).replace(faDigitsRegex, (char) => arNums[faNums.indexOf(char)]);
};
