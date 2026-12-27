/**
 * Check for exactly ten ASCII digits.
 *
 * @category Identity
 * @param nationalId - National ID text.
 * @returns True for ten digits. The check digit is not checked.
 * @example
 * ```ts
 * isValidNationalIdFormat('1234567890') // true
 * ```
 */
export function isValidNationalIdFormat(nationalId: string): boolean {
  return /^\d{10}$/.test(nationalId);
}
