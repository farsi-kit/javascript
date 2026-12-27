import { calculateCheckDigit } from '../calculateCheckDigit.js';
import { checkForRepeatedDigits } from './checkForRepeatedDigits.js';
import { generateNationalIdDigits } from './generateNationalIdDigits.js';
import type { NationalIdGenerationOptions, NationalIdGenerationResult } from './types.js';

/**
 * Generate a random national ID for testing, with its digits and number of attempts.
 *
 * @category Identity
 * @param options - Repeated digit handling, retry limit and random source.
 * @returns An ID with a correct check digit. It can still have repeated digits after the last retry.
 * @example
 * ```ts
 * createIranianNationalIdDetailed({ randomGenerator: () => 0.5 }).nationalId // '5555555555'
 * ```
 */
export function createIranianNationalIdDetailed(
  options: NationalIdGenerationOptions = {},
): NationalIdGenerationResult {
  const {
    preventRepeatedDigits = false,
    maxRetries = 100,
    randomGenerator = Math.random,
  } = options;

  let attempts = 0;

  while (attempts < maxRetries) {
    attempts++;

    const generationResult = generateNationalIdDigits(randomGenerator);

    const checkDigit = calculateCheckDigit(generationResult.weightedSum);
    const allDigits = [...generationResult.digits, checkDigit];

    const hasRepeatedDigits = checkForRepeatedDigits(allDigits);

    if (!preventRepeatedDigits || !hasRepeatedDigits) {
      return {
        nationalId: allDigits.join(''),
        digits: allDigits,
        checkDigit,
        attempts,
        hasRepeatedDigits,
      };
    }
  }

  // All retries produced repeated digits. Return one more result as is.
  const fallbackResult = generateNationalIdDigits(randomGenerator);
  const fallbackCheckDigit = calculateCheckDigit(fallbackResult.weightedSum);
  const fallbackDigits = [...fallbackResult.digits, fallbackCheckDigit];

  return {
    nationalId: fallbackDigits.join(''),
    digits: fallbackDigits,
    checkDigit: fallbackCheckDigit,
    attempts,
    hasRepeatedDigits: checkForRepeatedDigits(fallbackDigits),
  };
}
