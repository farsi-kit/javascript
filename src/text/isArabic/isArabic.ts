import { ArabicContextualForms } from '../../_internal/arabicForms.js';

/**
 * Check whether text is written in Arabic, based on letters that Persian does not use.
 *
 * @category Text
 * @param str - Text to inspect.
 * @param trimPattern - Characters to ignore.
 * @returns True if all characters are in the Arabic block and an Arabic-only letter is found.
 * @example
 * ```ts
 * isArabic('هل هذا نص فارسي؟') // true
 * ```
 */
export const isArabic = (str: string, trimPattern: RegExp = /["'-+()\s.]/g): boolean => {
  const text = str.replace(trimPattern, '');

  return /^[\u0600-\u06FF\s]+$/.test(text) && ArabicContextualForms.test(text);
};
