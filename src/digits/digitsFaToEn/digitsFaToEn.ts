import { isString } from '../../_internal/typeGuards.js';
import { faDigitsRegex, faNums } from '../constants.js';
import type { DigitsConverter } from '../types.js';

/**
 * Convert Persian digits to ASCII. For mixed scripts use autoConvertDigitsToEN.
 *
 * @category Digits
 * @param value - Text containing Persian digits.
 * @returns Text with Arabic-Indic digits and separators preserved.
 * @throws TypeError for non-string input.
 * @example
 * ```ts
 * digitsFaToEn('۰۱٢') // '01٢'
 * ```
 */
export const digitsFaToEn: DigitsConverter = (value) => {
  if (!isString(value)) throw TypeError('Kit: digitsFaToEn - The input must be string');

  return String(value).replace(faDigitsRegex, (char) => `${faNums.indexOf(char)}`);
};
