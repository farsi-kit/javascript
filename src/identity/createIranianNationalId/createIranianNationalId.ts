import { createIranianNationalIdDetailed } from '../createIranianNationalIdDetailed/createIranianNationalIdDetailed.js';
import type { NationalIdGenerationOptions } from '../createIranianNationalIdDetailed/types.js';

/**
 * Generate a random national ID for testing.
 *
 * @category Identity
 * @param options - Repeated digit handling, retry limit and random source.
 * @returns Ten digits with a correct check digit. The city prefix is not checked.
 * @example
 * ```ts
 * createIranianNationalId().length // 10
 * ```
 */
export function createIranianNationalId(options: NationalIdGenerationOptions = {}): string {
  const result = createIranianNationalIdDetailed(options);
  return result.nationalId;
}
