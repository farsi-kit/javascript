/** Check whether all digits are the same. */
export function checkForRepeatedDigits(digits: number[]): boolean {
  return digits.every((digit) => digit === digits[0]);
}
