import { autoConvertDigitsToEN } from '../../digits/autoConvertDigitsToEN/autoConvertDigitsToEN.js';

const separators = /[\s\u200e\u200f-]/g;
const digitsOnly = /^\d{0,16}$/;

/**
 * Clean partial card input without checking its issuer or checksum.
 *
 * @category Banking
 * @param input - Card text, optionally containing spaces, hyphens or direction marks.
 * @returns Up to 16 ASCII digits, or an empty string if invalid.
 * @example
 * ```ts
 * cardDigits('۶۲١۹-۸۶ ۱۸') // '62198618'
 * ```
 */
export function cardDigits(input: string): string {
  const digits = autoConvertDigitsToEN(input).replace(separators, '');
  return digitsOnly.test(digits) ? digits : '';
}
