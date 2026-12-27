import { hasArabic } from '../hasArabic/hasArabic.js';
import { toPersianChars } from '../toPersianChars/toPersianChars.js';

/**
 * Convert Arabic letters to Persian only when hasArabic detects them.
 *
 * Use toPersianChars for an unconditional conversion.
 *
 * @category Text
 * @param value - Text that may contain Arabic letters.
 * @returns The converted text, or the input when no Arabic letter is detected.
 * @example
 * ```ts
 * autoArabicToPersian('علي') // 'علی'
 * ```
 */
export function autoArabicToPersian(value: string): string {
  if (hasArabic(value)) {
    value = toPersianChars(value);
  }

  return value;
}
