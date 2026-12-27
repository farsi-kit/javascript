import { isTruthy } from '../../_internal/typeGuards.js';
import { iranianBankPrefixes } from './prefixes.js';

/**
 * Check length, obvious invalid patterns, the historical issuer allowlist and the Luhn checksum.
 *
 * @category Banking
 * @param digits - Prefer a string of 16 ASCII digits. Spaces are ignored. Use cardDigits for localized input.
 * @returns Undefined for falsy input, otherwise a boolean. Issuer lookup uses a separate catalog.
 * @example
 * ```ts
 * verifyCardNumber('621986') // false
 * ```
 */
export function verifyCardNumber(digits: number | string): boolean | undefined {
  if (!isTruthy(digits)) return undefined;

  const digitsResult: string = String(digits).replace(/\s/g, '').trim();

  if (!/^\d{16}$/.test(digitsResult)) {
    return false;
  }

  if (
    parseInt(digitsResult.slice(1, 11), 10) === 0 ||
    parseInt(digitsResult.slice(10, 16), 10) === 0
  ) {
    return false;
  }

  const bankPrefix: string = digitsResult.slice(0, 6);
  if (!iranianBankPrefixes.has(bankPrefix)) {
    return false;
  }

  // Luhn doubles every second digit, starting just left of the check digit.
  let sum: number = 0;
  let shouldDouble: boolean = false;

  for (let i = digitsResult.length - 1; i >= 0; i--) {
    let digit: number = parseInt(digitsResult[i], 10);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}
