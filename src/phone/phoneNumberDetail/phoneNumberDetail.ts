import { getPhoneNumberPrefix } from '../getPhoneNumberPrefix/getPhoneNumberPrefix.js';
import { isPhoneNumberValid } from '../isPhoneNumberValid/isPhoneNumberValid.js';
import type { OperatorModel } from '../types.js';
import { operators } from './operators.js';

/**
 * Look up the original operator allocation for a mobile prefix. Treat the shared record as read-only.
 *
 * @category Phone number
 * @param mobile - An ASCII mobile number in any format accepted by isPhoneNumberValid.
 * @returns The operator record including base, provinces, SIM types and optional model, or null.
 * @example
 * ```ts
 * phoneNumberDetail('09120000000')?.base // 'تهران'
 * ```
 */
export function phoneNumberDetail(mobile: string): OperatorModel | null {
  if (isPhoneNumberValid(mobile)) {
    const prefix = getPhoneNumberPrefix(mobile);

    return operators[prefix];
  }

  return null;
}
