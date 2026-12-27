import { CURRENCY_PATTERN, CURRENCY_UNITS } from './constants.js';

/** Identify the first currency in the text. */
export function detectCurrency(text: string): 'toman' | 'rial' | undefined {
  const matches = text.match(CURRENCY_PATTERN);
  if (!matches || matches.length === 0) {
    return undefined;
  }

  const firstMatch = matches[0];
  return CURRENCY_UNITS.get(firstMatch);
}
