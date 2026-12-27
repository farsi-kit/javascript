import { isPersian } from '../../numbers/addCommas/isPersian.js';
import { prefixes, ZWNJ } from './constants.js';

/** Join a known prefix to the Persian word after it. */
export function tryPrefixRule(
  prevToken: string | undefined,
  currentToken: string,
): string | undefined {
  if (prevToken && prefixes.includes(prevToken) && isPersian(currentToken, true)) {
    return prevToken + ZWNJ + currentToken;
  }
  return undefined;
}
