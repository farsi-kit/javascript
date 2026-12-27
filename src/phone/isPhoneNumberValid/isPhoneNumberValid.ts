import { getPhoneNumberPrefix } from '../getPhoneNumberPrefix/getPhoneNumberPrefix.js';
import { mobileRegex } from '../mobileRegex.js';
import { prefixes } from './prefixes.js';

/**
 * Check mobile syntax and the archived Iranian operator prefix list.
 *
 * @category Phone number
 * @param mobile - ASCII digits with a leading 0, +98, 98, 0098 or no country prefix.
 * @returns True for a supported format and assigned prefix. This does not verify ownership.
 * @example
 * ```ts
 * isPhoneNumberValid('+989120000000') // true
 * ```
 */
export function isPhoneNumberValid(mobile: string): boolean {
  return mobileRegex.test(mobile) && prefixes.includes(getPhoneNumberPrefix(mobile));
}
