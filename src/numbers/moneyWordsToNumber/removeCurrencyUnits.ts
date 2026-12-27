import { CURRENCY_PATTERN } from './constants.js';

/** Remove currency words before parsing the number. */
export function removeCurrencyUnits(text: string): string {
  return text.replace(CURRENCY_PATTERN, '').trim();
}
