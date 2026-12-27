import { cardBank } from './bankCodes.js';

/**
 * Find the historical Persian bank name for a card prefix.
 *
 * Names of merged banks are kept. Use resolveCardBank for the current display catalog.
 *
 * @category Banking
 * @param digits - A full or partial card number of 6 to 16 ASCII digits.
 * @returns The bank name, null if it is unknown, or undefined for empty input.
 * @example
 * ```ts
 * getBankNameFromCardNumber('6037701689095443') // 'بانک کشاورزی'
 * ```
 */
export function getBankNameFromCardNumber(digits?: number | string): string | null | undefined {
  if (!digits) return;

  const digitsLength = digits.toString().length;
  if (digitsLength < 6 || digitsLength > 16) return null;

  const code = digits.toString().substring(0, 6);
  if (code in cardBank) return cardBank[code];
  return null;
}
