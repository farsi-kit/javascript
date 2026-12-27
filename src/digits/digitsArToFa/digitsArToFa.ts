import { isString } from '../../_internal/typeGuards.js';
import { arDigitsRegex, arNums, faNums } from '../constants.js';
import type { DigitsConverter } from '../types.js';

/**
 * Replace Arabic-Indic digits with Persian digits.
 *
 * @category Digits
 * @param value - Text containing Arabic-Indic digits.
 * @returns Text with Latin digits preserved.
 * @throws TypeError for non-string input.
 * @example
 * ```ts
 * digitsArToFa('١۲3') // '۱۲3'
 * ```
 */
export const digitsArToFa: DigitsConverter = (value) => {
  if (!isString(value)) throw TypeError('Kit: digitsArToFa - The input must be string');

  return String(value).replace(arDigitsRegex, (char) => faNums[arNums.indexOf(char)]);
};
