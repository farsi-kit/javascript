import { digitsEnToFa } from '../../digits/digitsEnToFa/digitsEnToFa.js';
import { toPersianChars } from '../toPersianChars/toPersianChars.js';

/**
 * Normalize letters, Latin digits, whitespace and repeated punctuation. Half-spaces are kept.
 *
 * @category Text
 * @param text - Source text.
 * @returns Trimmed text without diacritics.
 * @example
 * ```ts
 * cleanText('سَلامٌ   123   دنیا') // 'سلام ۱۲۳ دنیا'
 * ```
 */
export function cleanText(text: string): string {
  let cleaned = toPersianChars(text);

  cleaned = cleaned.replace(/[ًٌٍَُِّْ]/g, '');

  cleaned = digitsEnToFa(cleaned);

  cleaned = cleaned.replace(/\s+/g, ' ');

  cleaned = cleaned.replace(/([.!?؟])\1+/g, '$1');

  return cleaned.trim();
}
