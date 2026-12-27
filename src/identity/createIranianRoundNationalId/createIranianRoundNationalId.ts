import { createIranianNationalId } from '../createIranianNationalId/createIranianNationalId.js';

/**
 * Generate a random national ID without repeated digits.
 *
 * @category Identity
 * @deprecated Use createIranianNationalId({ preventRepeatedDigits: true }).
 * @returns Ten digits with a correct check digit.
 * @example
 * ```ts
 * createIranianRoundNationalId().length // 10
 * ```
 */
export function createIranianRoundNationalId(): string {
  return createIranianNationalId({ preventRepeatedDigits: true });
}
