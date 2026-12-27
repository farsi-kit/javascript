import { isString } from '../../_internal/typeGuards.js';
import { digitsEnToFa } from '../../digits/digitsEnToFa/digitsEnToFa.js';
import { toPersianChars } from '../toPersianChars/toPersianChars.js';
import { PUNCTUATION_REPLACEMENTS, SLUG_REPLACEMENTS } from './constants.js';
import type { SlugifyOptions } from './types.js';

/**
 * Convert text to a slug, keeping Persian letters and half-spaces.
 *
 * @category Text
 * @param text - A non-empty title.
 * @param options - Separator, length, letter case and replacement settings.
 * @returns The slug. آ becomes ا, and digits are written in Persian by default.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * slugify('سلام، دنیا!') // 'سلام-دنیا'
 * ```
 */
export function slugify(text: string, options: SlugifyOptions = {}): string {
  if (!text || !isString(text)) {
    throw new Error('slugify: Input must be a non-empty string');
  }

  const {
    separator = '-',
    lowercase = true,
    removeRepeatedSeparators = true,
    maxLength,
    preserveNumbers = true,
    customReplacements = {},
  } = options;

  let result = text.trim();

  result = toPersianChars(result);

  for (const [from, to] of Object.entries(SLUG_REPLACEMENTS)) {
    result = result.replace(new RegExp(from, 'g'), to);
  }

  for (const [from, to] of Object.entries(PUNCTUATION_REPLACEMENTS)) {
    result = result.replace(new RegExp(from, 'g'), to);
  }

  if (preserveNumbers) {
    result = digitsEnToFa(result);
  }

  for (const [from, to] of Object.entries(customReplacements)) {
    result = result.replace(new RegExp(from, 'g'), to);
  }

  result = result.replace(
    // biome-ignore lint/suspicious/noMisleadingCharacterClass: Match individual code points, including joiners.
    /[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u200C\u200D\u200E\u200F\u2000-\u206F\u0020\u00A0\u1680\u180E\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF0-9a-zA-Z]/g,
    ' ',
  );

  result = result.replace(/\s+/g, separator);

  if (removeRepeatedSeparators && separator) {
    const escapedSeparator = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    result = result.replace(new RegExp(`${escapedSeparator}+`, 'g'), separator);
  }

  result = result.replace(new RegExp(`^\\${separator}+|\\${separator}+$`, 'g'), '');

  if (lowercase) {
    result = result.toLowerCase();
  }

  if (maxLength && result.length > maxLength) {
    result = result.substring(0, maxLength);
    const lastSeparatorIndex = result.lastIndexOf(separator);
    if (lastSeparatorIndex > maxLength * 0.8) {
      result = result.substring(0, lastSeparatorIndex);
    }
  }

  return result;
}
