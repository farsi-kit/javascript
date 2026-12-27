import { isPhoneNumberValid } from '../isPhoneNumberValid/isPhoneNumberValid.js';

/**
 * Convert a supported mobile number to local or international format.
 *
 * @category Phone number
 * @param phoneNumber - An ASCII mobile number with a known prefix.
 * @param token - The desired output prefix, either '0' or '+98'.
 * @returns A phone number in the requested format.
 * @throws Error with message "phone number is not valid" for invalid numbers.
 * @example
 * ```ts
 * phoneNumberNormalizer('09120000000', '+98') // '+989120000000'
 * ```
 */
export function phoneNumberNormalizer(phoneNumber: string, token: '0' | '+98'): string {
  if (!isPhoneNumberValid(phoneNumber)) {
    throw new Error('phone number is not valid');
  }

  const phoneSuffix = phoneNumber.split(/^(?:\+98|98|0098|0)/).pop();
  return token + phoneSuffix;
}
