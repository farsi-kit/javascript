import { cleanCardNumber } from '../cleanCardNumber/cleanCardNumber.js';

/**
 * Check for 16 ASCII digits after separators are removed.
 *
 * @category Banking
 * @param cardNumber - Card text.
 * @returns True for 16 digits. The prefix and checksum are not checked.
 * @example
 * ```ts
 * isValidCardNumberFormat('6037-7016-8909-5443') // true
 * ```
 */
export function isValidCardNumberFormat(cardNumber: string): boolean {
  const cleaned = cleanCardNumber(cardNumber);
  return /^\d{16}$/.test(cleaned);
}
