import { isPersian } from '../../numbers/addCommas/isPersian.js';
import { knownCompounds, ZWNJ } from './constants.js';

/** Join تر and ترین directly, then join known compounds with a half-space. */
export function tryCompoundRule(prevToken: string, currentToken: string): string | undefined {
  // biome-ignore lint/complexity/noUselessEscapeInRegex: Keep the original pattern unchanged.
  const comp = currentToken.match(/^(ترین|تر)([,\u060C\.!\?\u061F\u061B;:\)\]\}»"'…%]*)$/);
  if (comp && isPersian(prevToken, true)) {
    const [, suffix, trailing] = comp;
    return prevToken + suffix + (trailing || '');
  }

  for (const [w1, w2] of knownCompounds) {
    if (prevToken === w1 && currentToken === w2) {
      return prevToken + ZWNJ + currentToken;
    }
  }

  return undefined;
}
