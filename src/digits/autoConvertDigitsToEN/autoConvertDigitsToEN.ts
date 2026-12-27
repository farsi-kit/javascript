import { digitsFaToEn } from '../digitsFaToEn/digitsFaToEn.js';
import { digitsArToEn } from './digitsArToEn.js';

/**
 * Normalize Persian and Arabic-Indic digits to ASCII in a single call.
 *
 * @category Digits
 * @param value - A string, such as a phone number or order identifier.
 * @returns A string with whitespace, punctuation and leading zeroes preserved.
 * @example
 * ```ts
 * autoConvertDigitsToEN('۰۹١۲-٣٤') // '0912-34'
 * ```
 */
export function autoConvertDigitsToEN(value: string): string {
  if (!value) {
    return value;
  }

  value = digitsArToEn(value);
  value = digitsFaToEn(value);

  return value;
}
