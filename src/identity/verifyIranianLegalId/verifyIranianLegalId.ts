/**
 * Validate the national ID of an Iranian legal entity (شناسه ملی).
 *
 * @category Identity
 * @param legalId - At least 11 ASCII digits. Digits after the eleventh are ignored.
 * @returns True if the control digit matches, or undefined for empty input.
 * @example
 * ```ts
 * verifyIranianLegalId('10380284790') // true
 * ```
 */
export function verifyIranianLegalId(legalId: string | number): boolean | undefined {
  if (!legalId) return;
  legalId = String(legalId);
  const len = legalId.length;

  // biome-ignore lint/correctness/useParseIntRadix: Keep the original parsing, including prefixes such as 0x.
  if (len < 11 || parseInt(legalId) === 0) return false;

  // biome-ignore lint/correctness/useParseIntRadix: Keep the original parsing, including prefixes such as 0x.
  if (parseInt(legalId.slice(3, 9)) === 0) return false;
  // biome-ignore lint/correctness/useParseIntRadix: Keep the original parsing, including prefixes such as 0x.
  const controlDigit = parseInt(legalId.slice(10, 11));
  // biome-ignore lint/correctness/useParseIntRadix: Keep the original parsing, including prefixes such as 0x.
  const d = parseInt(legalId.slice(9, 10)) + 2;
  const z = [29, 27, 23, 19, 17];

  let sum = 0;
  // biome-ignore lint/correctness/useParseIntRadix: Keep the original parsing, including prefixes such as 0x.
  for (let i = 0; i < 10; i++) sum += (d + parseInt(legalId.slice(i, i + 1))) * z[i % 5];
  sum = sum % 11;
  if (sum === 10) sum = 0;
  return controlDigit === sum;
}
