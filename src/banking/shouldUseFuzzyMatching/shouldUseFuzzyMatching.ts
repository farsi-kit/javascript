import type { FuzzyMatchingConfig } from '../extractCardNumber/types.js';

/**
 * Check whether the number of masked digits is within the limit.
 *
 * @category Banking
 * @param text - Card text.
 * @param config - Mask pattern and limit. The pattern needs the global flag to count every mask.
 * @returns True if at least one digit is masked and the limit is not exceeded.
 * @example
 * ```ts
 * shouldUseFuzzyMatching('6037XX', defaultFuzzyConfig) // true
 * ```
 */
export function shouldUseFuzzyMatching(text: string, config: FuzzyMatchingConfig): boolean {
  if (!config.allowMaskedDigits) return false;

  const maskedCount = (text.match(config.maskPattern) || []).length;
  return maskedCount > 0 && maskedCount <= config.maxMaskedDigits;
}
