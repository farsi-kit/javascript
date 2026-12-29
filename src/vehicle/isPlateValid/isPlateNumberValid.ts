/** Check that every digit except the last is nonzero. */
export const isPlateNumberValid = (numbers: string): boolean => {
  // biome-ignore lint/suspicious/noGlobalIsNan: Keep the original coercion of the input.
  if (isNaN(+numbers)) {
    return false;
  }
  return numbers
    .split('')
    .slice(0, -1)
    .every((num) => +num !== 0);
};
