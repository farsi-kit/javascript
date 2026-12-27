import { isShebaValid } from '../isShebaValid/isShebaValid.js';
import { shebaPatternCode } from '../shebaPatterns.js';
import { shebaMapCodesMap } from './shebaCodes.js';
import type { ShebaResultWithAccountNumber, ShebaResultWithoutAccountNumber } from './types.js';

/**
 * Identify the bank of a Sheba number and extract the account number where the layout is known.
 *
 * @category Banking
 * @param shebaCode - A Sheba number with the upper-case IR prefix.
 * @returns Bank details, or null if the number is invalid or the bank is unknown.
 * @example
 * ```ts
 * getShebaInfo('IR820540102680020817909002')?.nickname // 'parsian'
 * ```
 */
export function getShebaInfo(
  shebaCode: string,
): ShebaResultWithAccountNumber | ShebaResultWithoutAccountNumber | null {
  if (!isShebaValid(shebaCode)) {
    return null;
  }

  const res = shebaPatternCode.exec(shebaCode);
  const codeAsString = res?.[1] ?? '';
  const bank = shebaMapCodesMap.get(codeAsString);

  if (!bank) {
    return null;
  }

  if ('process' in bank) {
    const data = bank.process(shebaCode);

    return {
      name: bank.name,
      nickname: bank.nickname,
      persianName: bank.persianName,
      code: codeAsString,
      accountNumberAvailable: true,
      accountNumber: data.normal,
      formattedAccountNumber: data.formatted,
    } as ShebaResultWithAccountNumber;
  }

  return {
    name: bank.name,
    nickname: bank.nickname,
    persianName: bank.persianName,
    code: codeAsString,
    accountNumberAvailable: false,
  } as ShebaResultWithoutAccountNumber;
}
