/** Calculate a national ID check digit from the weighted sum. */
export function calculateCheckDigit(weightedSum: number): number {
  const remainder = weightedSum % 11;
  return remainder < 2 ? remainder : 11 - remainder;
}
