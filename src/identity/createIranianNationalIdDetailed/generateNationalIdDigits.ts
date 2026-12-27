/** Generate nine digits and their sum with weights from 10 to 2. */
export function generateNationalIdDigits(randomGenerator: () => number): {
  digits: number[];
  weightedSum: number;
} {
  const digits: number[] = [];
  let weightedSum = 0;

  for (let weight = 10; weight >= 2; weight--) {
    const digit = Math.floor(randomGenerator() * 10);
    digits.push(digit);

    weightedSum += digit * weight;
  }

  return { digits, weightedSum };
}
