import { slugify } from '../slugify/slugify.js';

/**
 * Create a slug with digits written in Persian.
 *
 * @category Text
 * @param text - A non-empty title.
 * @param separator - Text between words.
 * @returns The slug.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * slugifyWithNumbers('text 456') // 'text-۴۵۶'
 * ```
 */
export function slugifyWithNumbers(text: string, separator = '-'): string {
  return slugify(text, { separator, preserveNumbers: true });
}
