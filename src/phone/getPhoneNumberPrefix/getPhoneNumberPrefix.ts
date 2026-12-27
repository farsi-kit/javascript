import { mobileRegex } from '../mobileRegex.js';

/**
 * Extract a three-digit mobile prefix without checking operator allocation.
 *
 * @category Phone number
 * @param mobile - An ASCII mobile number with an optional supported country prefix.
 * @returns Three digits starting with 9, or an empty string if the format is invalid.
 * @example
 * ```ts
 * getPhoneNumberPrefix('00989120000000') // '912'
 * ```
 */
export function getPhoneNumberPrefix(mobile: string): string {
  const phoneCountryPrefix = `${mobile}`.match(mobileRegex);

  // biome-ignore lint/style/noNonNullAssertion: Keep the original assertion after the match check.
  const prefix = phoneCountryPrefix && mobile.replace(phoneCountryPrefix![1], '').slice(0, 3);
  return prefix || '';
}
