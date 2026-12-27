import { ArabicContextualForms } from '../../_internal/arabicForms.js';

/**
 * Check whether text contains a letter that is used in Arabic but not in Persian.
 *
 * @category Text
 * @param str - Text to inspect.
 * @returns True if an Arabic-only letter is found.
 * @example
 * ```ts
 * hasArabic('hello علي') // true
 * ```
 */
export const hasArabic = (str: string): boolean =>
  /[\u0600-\u06FF]/.test(str) && ArabicContextualForms.test(str);
