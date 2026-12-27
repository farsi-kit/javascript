import { removeLineBreaks } from './removeLineBreaks.js';
import { tryCompoundRule } from './tryCompoundRule.js';
import { tryPrefixRule } from './tryPrefixRule.js';
import { trySuffixRule } from './trySuffixRule.js';

/**
 * Join Persian prefixes, suffixes and compounds that are separated by a space.
 *
 * ها and compounds get a half-space. The comparative endings تر and ترین are joined directly.
 * Whitespace is collapsed and removed before punctuation.
 *
 * @category Text
 * @param persianText - Source text.
 * @returns The corrected text, trimmed at both ends.
 * @example
 * ```ts
 * halfSpace('خانه ها بزرگ تر شدند') // 'خانه‌ها بزرگتر شدند'
 * ```
 */
export function halfSpace(persianText: string): string {
  const text = persianText.replace(/\s{2,}/g, ' ');

  const tokens = text.split(/(\s+)/);

  const result: string[] = [];

  let i = 0;
  while (i < tokens.length) {
    const token = tokens[i];

    if (!token.trim()) {
      const prev = result.length > 0 ? result[result.length - 1] : undefined;
      const next = i + 1 < tokens.length ? tokens[i + 1] : undefined;

      if (prev && next && !/\s/.test(next)) {
        // Rule priority: compound, suffix, prefix.
        const compoundResult = tryCompoundRule(prev, next);
        if (compoundResult) {
          result[result.length - 1] = compoundResult;
          i += 2;
          continue;
        }

        const suffixResult = trySuffixRule(prev, next);
        if (suffixResult) {
          result[result.length - 1] = suffixResult;
          i += 2;
          continue;
        }

        const prefixResult = tryPrefixRule(prev, next);
        if (prefixResult) {
          result[result.length - 1] = prefixResult;
          i += 2;
          continue;
        }
      }

      if (result.length > 0 && !/\s/.test(result[result.length - 1])) {
        result.push(' ');
      }
    } else {
      result.push(token);
    }

    i++;
  }

  let finalResult = result.join('').trim();

  finalResult = finalResult.replace(/\s{2,}/g, ' ');

  // Punctuation follows its word without a space.
  finalResult = finalResult.replace(/[ \t\n\r\f]+([,،.!؟])/g, '$1');

  finalResult = finalResult
    .split('\n')
    .map((line) => removeLineBreaks(line))
    .join('\n')
    .trim();

  return finalResult;
}
