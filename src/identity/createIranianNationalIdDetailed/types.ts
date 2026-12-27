/** Options for generating a national ID. */
export interface NationalIdGenerationOptions {
  /** Whether to ensure the generated ID doesn't have all identical digits */
  preventRepeatedDigits?: boolean;
  /** Maximum number of regeneration attempts for repeated digits prevention */
  maxRetries?: number;
  /** Custom random number generator function (for testing purposes) */
  randomGenerator?: () => number;
}

/** A generated national ID with its details. */
export interface NationalIdGenerationResult {
  /** The generated 10-digit National ID */
  nationalId: string;
  /** Array of individual digits for analysis */
  digits: number[];
  /** The calculated check digit */
  checkDigit: number;
  /** Number of generation attempts made */
  attempts: number;
  /** Whether the ID has repeated digits */
  hasRepeatedDigits: boolean;
}
