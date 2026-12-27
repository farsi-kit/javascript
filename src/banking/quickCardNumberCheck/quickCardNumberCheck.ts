/**
 * Check for four consecutive digits before a full search.
 *
 * @category Banking
 * @param text - Source text.
 * @returns True if the text may contain a card number.
 * @example
 * ```ts
 * quickCardNumberCheck('card ۶۰۳۷') // true
 * ```
 */
export function quickCardNumberCheck(text: string): boolean {
  return /[\u06F0-\u06F9\u0660-\u06690-9]{4}/.test(text);
}
