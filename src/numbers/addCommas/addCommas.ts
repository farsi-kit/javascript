import { isNumber, isString } from '../../_internal/typeGuards.js';
import { digitsFaToEn } from '../../digits/digitsFaToEn/digitsFaToEn.js';
import { isPersian } from './isPersian.js';

/**
 * Group the integer part in threes, preserving the decimal digits of string input.
 *
 * @category Numbers
 * @param input - A number or numeric string. Existing ASCII commas are stripped first.
 * @returns An ASCII string with commas, or an empty string on invalid input.
 * @example
 * ```ts
 * addCommas('-12345.60') // '-12,345.60'
 * ```
 */
export const addCommas = (input: number | string): string => {
  if (!isString(input) && !isNumber(input)) return '';

  const inputStr = input.toString().replace(/,/g, '');
  const serializedInputDigits = isPersian(inputStr) ? digitsFaToEn(inputStr) : inputStr;

  if (!serializedInputDigits.match(/^-?\d+(\.\d+)?$/)) {
    return '';
  }

  const isNegative = serializedInputDigits.startsWith('-');

  const positiveInput = isNegative ? serializedInputDigits.slice(1) : serializedInputDigits;

  const [integerPart, decimalPart] = positiveInput.split('.');

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  const formattedNumber = decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;

  return isNegative ? `-${formattedNumber}` : formattedNumber;
};
