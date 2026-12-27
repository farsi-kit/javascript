import { isPersian } from '../../numbers/addCommas/isPersian.js';
import { suffixTokenRegex, ZWNJ } from './constants.js';

/** Join ها with a half-space, and تر or ترین directly, keeping trailing punctuation. */
export function trySuffixRule(prevToken: string, currentToken: string): string | undefined {
  if (!isPersian(prevToken, true)) return undefined;

  const m = currentToken.match(suffixTokenRegex);
  if (!m) return undefined;
  const [, suffix, trailing] = m;

  if (suffix === 'ها') {
    // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
    return prevToken + ZWNJ + 'ها' + (trailing || '');
  }
  if (suffix === 'ترین') {
    // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
    return prevToken + 'ترین' + (trailing || '');
  }
  if (suffix === 'تر') {
    // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
    return prevToken + 'تر' + (trailing || '');
  }
  return undefined;
}
