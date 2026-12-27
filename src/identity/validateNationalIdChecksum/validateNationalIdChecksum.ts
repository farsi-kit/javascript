import { calculateCheckDigit } from '../calculateCheckDigit.js';
import { isValidNationalIdFormat } from '../isValidNationalIdFormat/isValidNationalIdFormat.js';

/**
 * Check the format and check digit of a national ID.
 *
 * Repeated digits such as 1111111111 pass. Use verifyIranianNationalId to reject them.
 *
 * @category Identity
 * @param nationalId - Ten ASCII digits.
 * @returns True if the check digit matches.
 * @example
 * ```ts
 * validateNationalIdChecksum('0499370899') // true
 * ```
 */
export function validateNationalIdChecksum(nationalId: string): boolean {
  if (!isValidNationalIdFormat(nationalId)) {
    return false;
  }

  const digits = nationalId.split('').map(Number);
  const checkDigit = digits[9];

  let weightedSum = 0;
  for (let i = 0; i < 9; i++) {
    weightedSum += digits[i] * (10 - i);
  }

  const expectedCheckDigit = calculateCheckDigit(weightedSum);
  return checkDigit === expectedCheckDigit;
}
