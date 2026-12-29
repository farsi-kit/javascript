import { KitError } from '../../_internal/kitError.js';
import { toPersianChars } from '../../text/toPersianChars/toPersianChars.js';
import { IRAN_STATES } from './states.js';

/**
 * Find the capital of an Iranian province.
 *
 * @category Geography
 * @param state - Province name. Arabic letters are converted.
 * @returns The capital in Persian.
 * @throws KitError if the province is unknown.
 * @example
 * ```ts
 * findCapitalByProvince('خراسان رضوي') // 'مشهد'
 * ```
 */
export const findCapitalByProvince = (state: string): string => {
  const normalizeState = toPersianChars(state) as string;

  // biome-ignore lint/style/noNonNullAssertion: The value is checked before this lookup.
  if (IRAN_STATES.has(normalizeState)) return IRAN_STATES.get(normalizeState)!;

  throw new KitError('findCapitalByProvince', 'no province found');
};
