import { slugify } from '../slugify/slugify.js';

/**
 * Create a lower-case slug separated by single hyphens.
 *
 * @category Text
 * @param text - A non-empty title.
 * @returns The slug.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * slugifySimple('Hello دنیا') // 'hello-دنیا'
 * ```
 */
export function slugifySimple(text: string): string {
  return slugify(text, {
    separator: '-',
    lowercase: true,
    removeRepeatedSeparators: true,
  });
}
