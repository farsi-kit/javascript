import { isTruthy } from '../../_internal/typeGuards.js';
import { invalidNationalIdSequences } from './invalidSequences.js';
import { validNationalIdPrefixes } from './prefixes.js';
import type { VerifyIranianNationalIdOptions } from './types.js';

/**
 * Validate an Iranian national ID (کد ملی).
 *
 * @category Identity
 * @param nationalId - 8 to 10 ASCII digits. Missing leading zeroes are added.
 * @param options - Set checkPrefix to also require a known city prefix.
 * @returns True if the ID is valid. This does not verify identity.
 * @example
 * ```ts
 * verifyIranianNationalId('0499370899') // true
 * ```
 */
export function verifyIranianNationalId(
  nationalId: string | number,
  options: VerifyIranianNationalIdOptions = { checkPrefix: false },
): boolean {
  if (!isTruthy(nationalId)) {
    return false;
  }

  const idString = String(nationalId).trim();
  const lengthOfId: number = idString.length;

  if (invalidNationalIdSequences.has(idString)) {
    return false;
  }

  if (lengthOfId < 8 || lengthOfId > 10 || parseInt(idString, 10) === 0) {
    return false;
  }

  // Restore leading zeroes to reach ten digits.
  // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
  const paddedId = ('0000' + idString).slice(lengthOfId + 4 - 10);

  // The six middle digits cannot all be zero.
  if (parseInt(paddedId.slice(3, 9), 10) === 0) {
    return false;
  }

  if (options.checkPrefix) {
    const prefix = paddedId.substring(0, 3);
    if (!validNationalIdPrefixes.has(prefix)) {
      return false;
    }
  }

  const checkDigit = parseInt(paddedId.slice(9, 10), 10);

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const digit = parseInt(paddedId.slice(i, i + 1), 10);

    sum += digit * (10 - i);
  }

  sum = sum % 11;

  return (sum < 2 && checkDigit === sum) || (sum >= 2 && checkDigit === 11 - sum);
}
