import { isString } from '../../_internal/typeGuards.js';
import { arDigitsRegex, arNums } from '../constants.js';
import type { DigitsConverter } from '../types.js';

/** Convert Arabic-Indic digits to ASCII before the Persian digit pass. */
export const digitsArToEn: DigitsConverter = (value) => {
  if (!isString(value)) throw TypeError('Kit: digitsArToEn - The input must be string');

  return String(value).replace(arDigitsRegex, (char) => `${arNums.indexOf(char)}`);
};
