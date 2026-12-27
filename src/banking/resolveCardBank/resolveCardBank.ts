import { cardDigits } from '../cardDigits/cardDigits.js';
import { banks } from './banks.js';
import type { CardBank } from './types.js';

const byPrefix = new Map<string, CardBank>();
for (const bank of banks) {
  for (const prefix of bank.cardBins) {
    byPrefix.set(prefix, bank);
  }
}

/**
 * Identify the issuer using an eight-digit prefix before falling back to six digits.
 *
 * @category Banking
 * @param input - A full number or a partial card string with at least six digits.
 * @returns A shared issuer record, or null for malformed or unrecognized input.
 * @example
 * ```ts
 * resolveCardBank('62198618')?.bankId // 'blu'
 * ```
 */
export function resolveCardBank(input: string): CardBank | null {
  const digits = cardDigits(input);
  if (digits.length < 6) {
    return null;
  }
  return byPrefix.get(digits.slice(0, 8)) ?? byPrefix.get(digits.slice(0, 6)) ?? null;
}
