import { moneyWordsToNumber } from '../moneyWordsToNumber/moneyWordsToNumber.js';
import type { MoneyWordsToNumberOptions } from '../moneyWordsToNumber/types.js';

/**
 * Convert an amount in rials to a number.
 *
 * @category Numbers
 * @param rialsWords - An amount in words. The currency can be omitted.
 * @param options - Options of moneyWordsToNumber except from.
 * @returns The amount in rials, or in the currency set by to.
 * @example
 * ```ts
 * rialsWordsToNumber('صد ریال', { to: 'toman' }) // 10000
 * ```
 */
export function rialsWordsToNumber(
  rialsWords: string,
  options: Omit<MoneyWordsToNumberOptions, 'from'> = {},
): number {
  return moneyWordsToNumber(rialsWords, {
    ...options,
    from: 'rial',
  });
}
