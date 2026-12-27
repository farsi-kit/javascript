import { slugify } from '../slugify/slugify.js';

/**
 * Create a slug with a custom separator and default options.
 *
 * @category Text
 * @param text - A non-empty title.
 * @param separator - Text between words.
 * @returns The slug.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * createSlug('سلام دنیا', '_') // 'سلام_دنیا'
 * ```
 */
export function createSlug(text: string, separator = '-'): string {
  return slugify(text, { separator });
}
