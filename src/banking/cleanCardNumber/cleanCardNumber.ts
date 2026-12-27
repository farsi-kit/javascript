import { acceptableKeywords } from '../extractCardNumber/constants.js';

/**
 * Remove spaces, hyphens, underscores, dots and asterisks from a card number.
 *
 * @category Banking
 * @param cardNumber - Card text.
 * @returns Card text without separators. Digits are not converted.
 * @example
 * ```ts
 * cleanCardNumber('6037-7016 8909.5443') // '6037701689095443'
 * ```
 */
export function cleanCardNumber(cardNumber: string): string {
  return cardNumber.replace(acceptableKeywords, '');
}
