import { moneyWordsToNumber } from '../moneyWordsToNumber/moneyWordsToNumber.js';
import type { MoneyWordsToNumberOptions } from '../moneyWordsToNumber/types.js';

/**
 * Convert an amount in tomans to a number.
 *
 * @category Numbers
 * @param tomansWords - An amount in words. The currency can be omitted.
 * @param options - Options of moneyWordsToNumber except from.
 * @returns The amount in tomans, or in the currency set by to.
 * @example
 * ```ts
 * tomansWordsToNumber('یک تومن', { to: 'rial' }) // 10000
 * ```
 */
export function tomansWordsToNumber(
  tomansWords: string,
  options: Omit<MoneyWordsToNumberOptions, 'from'> = {},
): number {
  return moneyWordsToNumber(tomansWords, {
    ...options,
    from: 'toman',
  });
}
