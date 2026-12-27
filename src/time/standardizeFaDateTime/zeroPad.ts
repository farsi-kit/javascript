/** Add a leading zero to a single character. */
export function zeroPad(numStr: string): string {
  // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
  return numStr.length === 1 ? '0' + numStr : numStr;
}
