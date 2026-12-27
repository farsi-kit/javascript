import { shebaPattern } from '../shebaPatterns.js';
import { shebaIso7064Mod97 } from './shebaIso7064Mod97.js';

/**
 * Check the length and check digits of a Sheba (Iranian IBAN) number.
 *
 * @category Banking
 * @param shebaCode - ASCII digits with an optional IR prefix and no spaces.
 * @returns True if the checksum matches. This does not verify that the account exists.
 * @example
 * ```ts
 * isShebaValid('IR820540102680020817909002') // true
 * ```
 */
export function isShebaValid(shebaCode: string): boolean {
  shebaCode = shebaCode.toUpperCase();

  if (!shebaCode.startsWith('IR')) shebaCode = `IR${shebaCode}`;

  if (shebaCode.length !== 26) {
    return false;
  }

  if (!shebaPattern.test(shebaCode)) {
    return false;
  }

  const d1 = shebaCode.charCodeAt(0) - 65 + 10;
  const d2 = shebaCode.charCodeAt(1) - 65 + 10;

  let newStr = shebaCode.slice(4);
  newStr += d1.toString() + d2.toString() + shebaCode.slice(2, 4);

  const remainder = shebaIso7064Mod97(newStr);

  return remainder === 1;
}
