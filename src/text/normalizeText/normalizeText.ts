import { digitsEnToFa } from '../../digits/digitsEnToFa/digitsEnToFa.js';
import { toPersianChars } from '../toPersianChars/toPersianChars.js';

/** Fold whitespace and punctuation before zero-width character removal. */
function cleanText(text: string): string {
  let cleaned = toPersianChars(text);

  cleaned = cleaned.replace(/[ًٌٍَُِّْ]/g, '');

  cleaned = digitsEnToFa(cleaned);

  cleaned = cleaned.replace(/\s+/g, ' ');

  cleaned = cleaned.replace(/([.!?؟])\1+/g, '$1');

  return cleaned.trim();
}

/**
 * Prepare a search key by normalizing letters, Latin digits, whitespace and punctuation.
 *
 * @category Text
 * @param text - Source text. Keep a separate copy for display.
 * @returns Trimmed text without diacritics or zero-width joiners and non-joiners.
 * @example
 * ```ts
 * normalizeText('  سَلام   دنيا 12!!! ') // 'سلام دنیا ۱۲!'
 * ```
 */
export function normalizeText(text: string): string {
  let normalized = cleanText(text);

  normalized = toPersianChars(normalized);

  // biome-ignore lint/suspicious/noMisleadingCharacterClass: Remove individual zero-width code points, including joiners.
  normalized = normalized.replace(/[\u200B\u200C\u200D\uFEFF]/g, '');

  normalized = normalized.replace(/ي/g, 'ی').replace(/ك/g, 'ک');

  return normalized;
}
